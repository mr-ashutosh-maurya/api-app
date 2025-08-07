import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { getCookie, setCookie } from "hono/cookie";
import { 
  getOAuthRedirectUrl,
  exchangeCodeForSessionToken,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME
} from "@getmocha/users-service/backend";
import { TestApiRequestSchema } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

// Authentication endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Get all API categories
app.get("/api/categories", async (c) => {
  const db = c.env.DB;
  const categories = await db.prepare("SELECT * FROM api_categories ORDER BY name").all();
  return c.json(categories.results);
});

// Get APIs by category
app.get("/api/categories/:categoryId/apis", async (c) => {
  const categoryId = c.req.param("categoryId");
  const db = c.env.DB;
  const apis = await db.prepare("SELECT * FROM apis WHERE category_id = ? AND is_active = 1 ORDER BY name").bind(categoryId).all();
  return c.json(apis.results);
});

// Get single API
app.get("/api/apis/:apiId", async (c) => {
  const apiId = c.req.param("apiId");
  const db = c.env.DB;
  const api = await db.prepare("SELECT * FROM apis WHERE id = ?").bind(apiId).first();
  if (!api) {
    return c.json({ error: "API not found" }, 404);
  }
  return c.json(api);
});

// Test API endpoint
app.post("/api/test", zValidator("json", TestApiRequestSchema), async (c) => {
  const { api_id, request_body } = c.req.valid("json");
  const db = c.env.DB;
  
  // Get the API details
  const api = await db.prepare("SELECT * FROM apis WHERE id = ?").bind(api_id).first();
  if (!api) {
    return c.json({ error: "API not found" }, 404);
  }

  // Mock API response based on the sample_response
  const startTime = Date.now();
  let mockResponse;
  let statusCode = 200;
  
  try {
    mockResponse = api.sample_response && typeof api.sample_response === 'string' 
      ? JSON.parse(api.sample_response) 
      : { message: "Success" };
  } catch {
    mockResponse = { message: "Success" };
  }

  const responseTime = Date.now() - startTime + Math.floor(Math.random() * 100) + 50; // Add some realistic latency

  // Save the test result
  await db.prepare(`
    INSERT INTO api_tests (api_id, request_body, response_body, status_code, response_time)
    VALUES (?, ?, ?, ?, ?)
  `).bind(
    api_id,
    request_body ? String(request_body) : null,
    JSON.stringify(mockResponse),
    statusCode,
    responseTime
  ).run();

  // If user is authenticated, also save to user_api_calls
  const user = c.get("user");
  if (user) {
    await db.prepare(`
      INSERT INTO user_api_calls (user_id, api_id, request_body, response_body, status_code, response_time)
      VALUES (?, ?, ?, ?, ?, ?)
    `).bind(
      user.id,
      api_id,
      request_body ? String(request_body) : null,
      JSON.stringify(mockResponse),
      statusCode,
      responseTime
    ).run();
  }

  return c.json({
    status_code: statusCode,
    response_time: responseTime,
    response: mockResponse
  });
});

// Get test history for an API
app.get("/api/apis/:apiId/tests", async (c) => {
  const apiId = c.req.param("apiId");
  const db = c.env.DB;
  const tests = await db.prepare("SELECT * FROM api_tests WHERE api_id = ? ORDER BY tested_at DESC LIMIT 10").bind(apiId).all();
  return c.json(tests.results);
});

// User favorites endpoints
app.get("/api/users/favorites", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const db = c.env.DB;
  
  const favorites = await db.prepare(`
    SELECT a.* FROM apis a
    INNER JOIN user_favorites uf ON a.id = uf.api_id
    WHERE uf.user_id = ? AND a.is_active = 1
    ORDER BY uf.created_at DESC
  `).bind(user.id).all();
  
  return c.json(favorites.results);
});

app.post("/api/users/favorites/:apiId", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const apiId = c.req.param("apiId");
  const db = c.env.DB;
  
  // Check if already favorited
  const existing = await db.prepare("SELECT id FROM user_favorites WHERE user_id = ? AND api_id = ?")
    .bind(user.id, apiId).first();
  
  if (existing) {
    return c.json({ message: "Already in favorites" }, 200);
  }
  
  await db.prepare("INSERT INTO user_favorites (user_id, api_id) VALUES (?, ?)")
    .bind(user.id, apiId).run();
  
  return c.json({ message: "Added to favorites" }, 200);
});

app.delete("/api/users/favorites/:apiId", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const apiId = c.req.param("apiId");
  const db = c.env.DB;
  
  await db.prepare("DELETE FROM user_favorites WHERE user_id = ? AND api_id = ?")
    .bind(user.id, apiId).run();
  
  return c.json({ message: "Removed from favorites" }, 200);
});

// User API usage endpoints
app.get("/api/users/api-calls", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const db = c.env.DB;
  
  const calls = await db.prepare(`
    SELECT 
      uac.*,
      a.name as api_name,
      a.endpoint as api_endpoint
    FROM user_api_calls uac
    INNER JOIN apis a ON uac.api_id = a.id
    WHERE uac.user_id = ?
    ORDER BY uac.called_at DESC
    LIMIT 50
  `).bind(user.id).all();
  
  return c.json(calls.results);
});

app.get("/api/users/usage-stats", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const db = c.env.DB;
  
  const stats = await db.prepare(`
    SELECT 
      COUNT(*) as total_calls,
      SUM(CASE WHEN status_code >= 200 AND status_code < 300 THEN 1 ELSE 0 END) as successful_calls,
      SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END) as failed_calls,
      AVG(response_time) as average_response_time
    FROM user_api_calls
    WHERE user_id = ?
  `).bind(user.id).first();
  
  const mostUsedApi = await db.prepare(`
    SELECT a.name
    FROM user_api_calls uac
    INNER JOIN apis a ON uac.api_id = a.id
    WHERE uac.user_id = ?
    GROUP BY uac.api_id
    ORDER BY COUNT(*) DESC
    LIMIT 1
  `).bind(user.id).first();
  
  return c.json({
    total_calls: Number(stats?.total_calls) || 0,
    successful_calls: Number(stats?.successful_calls) || 0,
    failed_calls: Number(stats?.failed_calls) || 0,
    average_response_time: Math.round(Number(stats?.average_response_time) || 0),
    most_used_api: mostUsedApi?.name || 'None'
  });
});

export default app;
