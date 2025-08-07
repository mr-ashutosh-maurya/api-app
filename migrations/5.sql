
-- Insert sample APIs for Weather & Location category (id=5)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(5, 'Current Weather', 'Get current weather conditions for any location', 'https://api.weather.com/current', 'GET', '{"location": "New York, NY", "units": "metric"}', '{"location": "New York, NY", "temperature": 22, "humidity": 65, "wind_speed": 8, "condition": "partly_cloudy", "feels_like": 24}'),
(5, 'Weather Forecast', 'Get detailed weather forecast up to 7 days', 'https://api.weather.com/forecast', 'GET', '{"location": "40.7128,-74.0060", "days": 5}', '{"forecast": [{"date": "2024-08-07", "high": 28, "low": 18, "condition": "sunny", "precipitation": 0}], "location": "New York, NY"}'),
(5, 'Geocoding', 'Convert addresses to coordinates and vice versa', 'https://api.maps.com/geocode', 'POST', '{"address": "Times Square, New York, NY"}', '{"latitude": 40.7580, "longitude": -73.9855, "formatted_address": "Times Square, New York, NY 10036, USA", "place_id": "ChIJmQJIxlVYwokRLgeuocVOGVU"}');

-- Insert sample APIs for AI & Machine Learning category (id=6)
INSERT INTO apis (category_id, name, description, endpoint, method, sample_request, sample_response) VALUES
(6, 'Text Analysis', 'Analyze sentiment, entities, and topics in text', 'https://api.ai.com/text/analyze', 'POST', '{"text": "I love this new product! It works amazingly well.", "features": ["sentiment", "entities", "keywords"]}', '{"sentiment": {"score": 0.8, "label": "positive"}, "entities": [{"text": "product", "type": "CONSUMER_GOOD", "confidence": 0.9}], "keywords": ["love", "product", "amazingly"]}'),
(6, 'Image Recognition', 'Identify objects, faces, and scenes in images', 'https://api.ai.com/vision/analyze', 'POST', '{"image_url": "https://example.com/photo.jpg", "features": ["objects", "faces", "text"]}', '{"objects": [{"name": "car", "confidence": 0.95, "bounding_box": [100, 200, 300, 400]}], "faces": [{"age": 25, "gender": "female", "emotions": {"happy": 0.8}}]}'),
(6, 'Language Translation', 'Translate text between multiple languages', 'https://api.ai.com/translate', 'POST', '{"text": "Hello, how are you?", "source_language": "en", "target_language": "es"}', '{"translated_text": "Hola, ¿cómo estás?", "confidence": 0.99, "detected_language": "en", "character_count": 18}');
