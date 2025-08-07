
-- Insert sample APIs for E-commerce category (id=1)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(1, 'Product Search', 'Search for products with filters and pagination', 'https://api.ecommerce.com/products/search', 'POST', '{"query": "laptop", "category": "electronics", "limit": 10, "price_min": 500, "price_max": 2000}', '{"products": [{"id": 1, "name": "MacBook Pro", "price": 1299, "category": "electronics", "rating": 4.5}], "total": 156, "page": 1}'),
(1, 'Order Management', 'Create and manage customer orders', 'https://api.ecommerce.com/orders', 'POST', '{"customer_id": 123, "items": [{"product_id": 1, "quantity": 2}], "shipping_address": "123 Main St"}', '{"order_id": "ORD-001", "status": "pending", "total": 2598, "estimated_delivery": "2024-08-15"}'),
(1, 'Inventory Check', 'Check product availability and stock levels', 'https://api.ecommerce.com/inventory/{product_id}', 'GET', '{}', '{"product_id": 1, "stock_quantity": 45, "is_available": true, "warehouse_locations": ["NY", "CA"]}');

-- Insert sample APIs for Social Media category (id=2)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(2, 'User Timeline', 'Get user posts and activity timeline', 'https://api.social.com/users/{user_id}/timeline', 'GET', '{"limit": 20, "offset": 0}', '{"posts": [{"id": 1, "content": "Hello world!", "author": "john_doe", "likes": 42, "created_at": "2024-08-06T10:00:00Z"}], "has_more": true}'),
(2, 'Create Post', 'Create a new social media post', 'https://api.social.com/posts', 'POST', '{"content": "Check out this amazing sunset!", "media_urls": ["https://example.com/image.jpg"], "visibility": "public"}', '{"post_id": 12345, "status": "published", "url": "https://social.com/posts/12345", "engagement": {"likes": 0, "shares": 0}}'),
(2, 'Follow User', 'Follow or unfollow another user', 'https://api.social.com/users/{user_id}/follow', 'POST', '{"action": "follow"}', '{"success": true, "relationship": "following", "follower_count": 1250}');

-- Insert sample APIs for Financial Services category (id=3)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(3, 'Payment Processing', 'Process credit card and digital payments', 'https://api.payments.com/charges', 'POST', '{"amount": 2500, "currency": "USD", "payment_method": "card", "card_token": "tok_visa1234"}', '{"charge_id": "ch_1234567890", "status": "succeeded", "amount": 2500, "fee": 75, "net_amount": 2425}'),
(3, 'Account Balance', 'Get current account balance and transaction history', 'https://api.bank.com/accounts/{account_id}/balance', 'GET', '{}', '{"account_id": "acc_123", "balance": 15420.50, "available_balance": 15420.50, "currency": "USD", "last_transaction": "2024-08-06T09:30:00Z"}'),
(3, 'Currency Exchange', 'Get real-time currency exchange rates', 'https://api.forex.com/exchange-rates', 'GET', '{"base_currency": "USD", "target_currencies": ["EUR", "GBP", "JPY"]}', '{"rates": {"EUR": 0.85, "GBP": 0.78, "JPY": 110.25}, "timestamp": "2024-08-06T12:00:00Z"}');

-- Insert sample APIs for News & Media category (id=4)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(4, 'Breaking News', 'Get latest breaking news articles', 'https://api.news.com/breaking-news', 'GET', '{"category": "technology", "limit": 10}', '{"articles": [{"title": "AI Revolution in Tech", "summary": "Latest developments...", "author": "Jane Smith", "published_at": "2024-08-06T11:00:00Z", "url": "https://news.com/ai-tech"}]}'),
(4, 'Search Articles', 'Search news articles by keywords and filters', 'https://api.news.com/search', 'POST', '{"query": "artificial intelligence", "date_from": "2024-08-01", "sources": ["techcrunch", "wired"], "sort_by": "relevance"}', '{"articles": [{"title": "AI Breakthrough", "content": "Scientists have...", "relevance_score": 0.95, "sentiment": "positive"}], "total_results": 1247}'),
(4, 'Media Upload', 'Upload images and videos for articles', 'https://api.news.com/media/upload', 'POST', '{"file_type": "image", "filename": "breaking_news.jpg", "alt_text": "Breaking news scene"}', '{"media_id": "media_12345", "url": "https://cdn.news.com/images/breaking_news.jpg", "thumbnail_url": "https://cdn.news.com/thumbs/breaking_news_thumb.jpg"}');
