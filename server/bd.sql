-- Проверяем и создаем индексы простым способом

-- 1. Проверяем наличие индекса для user_notifications (user_id)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'user_notifications' 
                  AND index_name = 'idx_user_notifications_user' LIMIT 1);

-- Если индекс не существует, создаем его
SET @create_idx = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_user_notifications_user ON user_notifications(user_id)', 
    'SELECT 1');

-- Выполняем создание индекса через отдельный запрос
SET @sql_text = @create_idx;

-- Создаем индекс если нужно
PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. Проверяем наличие индекса для user_notifications (is_read, sent_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'user_notifications' 
                  AND index_name = 'idx_user_notifications_read' LIMIT 1);

-- Если индекс не существует, создаем его
SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_user_notifications_read ON user_notifications(is_read, sent_at)', 
    'SELECT 1');

-- Создаем индекс если нужно
PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 3. Проверяем наличие индекса для aggregated_segment_data (timestamp)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'aggregated_segment_data' 
                  AND index_name = 'idx_aggregated_segment_time' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_aggregated_segment_time ON aggregated_segment_data(timestamp)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 4. Проверяем наличие индекса для api_logs (created_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'api_logs' 
                  AND index_name = 'idx_api_logs_created' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_api_logs_created ON api_logs(created_at)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 5. Проверяем наличие индекса для congestion_forecasts (forecast_for)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'congestion_forecasts' 
                  AND index_name = 'idx_congestion_forecasts_time' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_congestion_forecasts_time ON congestion_forecasts(forecast_for)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 6. Проверяем наличие индекса для current_vehicle_positions (last_update)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'current_vehicle_positions' 
                  AND index_name = 'idx_current_vehicles_updated' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_current_vehicles_updated ON current_vehicle_positions(last_update)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 7. Проверяем наличие индекса для raw_traffic_data (recorded_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'raw_traffic_data' 
                  AND index_name = 'idx_raw_data_recorded' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_raw_data_recorded ON raw_traffic_data(recorded_at)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 8. Проверяем наличие индекса для road_events (created_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'road_events' 
                  AND index_name = 'idx_road_events_created' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_road_events_created ON road_events(created_at)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 9. Проверяем наличие индекса для route_history (created_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'route_history' 
                  AND index_name = 'idx_route_history_created' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_route_history_created ON route_history(created_at)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 10. Проверяем наличие индекса для transport_stops (created_at)
SET @idx_check = (SELECT 1 FROM information_schema.statistics 
                  WHERE table_schema = DATABASE() 
                  AND table_name = 'transport_stops' 
                  AND index_name = 'idx_transport_stops_created' LIMIT 1);

SET @sql_text = IF(@idx_check IS NULL, 
    'CREATE INDEX idx_transport_stops_created ON transport_stops(created_at)', 
    'SELECT 1');

PREPARE stmt FROM @sql_text;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Проверяем и создаем функцию calculate_congestion_level (упрощенная версия)
DELIMITER $$

DROP FUNCTION IF EXISTS calculate_congestion_level$$

CREATE FUNCTION calculate_congestion_level(
    avg_speed DOUBLE,
    speed_limit DOUBLE,
    vehicle_count INT
) RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE ratio DOUBLE;
    DECLARE level INT;
    
    IF speed_limit IS NULL OR speed_limit = 0 THEN
        SET speed_limit = 60;
    END IF;
    
    SET ratio = avg_speed / speed_limit;
    
    IF ratio >= 0.8 THEN
        SET level = 1;
    ELSEIF ratio >= 0.6 THEN
        SET level = 2;
    ELSEIF ratio >= 0.5 THEN
        SET level = 3;
    ELSEIF ratio >= 0.4 THEN
        SET level = 4;
    ELSEIF ratio >= 0.35 THEN
        SET level = 5;
    ELSEIF ratio >= 0.3 THEN
        SET level = 6;
    ELSEIF ratio >= 0.25 THEN
        SET level = 7;
    ELSEIF ratio >= 0.2 THEN
        SET level = 8;
    ELSEIF ratio >= 0.15 THEN
        SET level = 9;
    ELSE
        SET level = 10;
    END IF;
    
    IF vehicle_count > 50 AND level < 10 THEN
        SET level = level + 1;
    END IF;
    
    RETURN level;
END$$

DELIMITER ;

-- Проверяем наличие триггеров и создаем их если нужно
DELIMITER $$

-- Проверяем и создаем триггер для users
DROP TRIGGER IF EXISTS before_insert_users$$
CREATE TRIGGER before_insert_users
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    IF NEW.user_id IS NULL THEN
        SET NEW.user_id = UUID();
    END IF;
END$$

-- Проверяем и создаем триггер для api_keys
DROP TRIGGER IF EXISTS before_insert_api_keys$$
CREATE TRIGGER before_insert_api_keys
BEFORE INSERT ON api_keys
FOR EACH ROW
BEGIN
    IF NEW.key_id IS NULL THEN
        SET NEW.key_id = UUID();
    END IF;
END$$

-- Проверяем и создаем триггер для transport_vehicles
DROP TRIGGER IF EXISTS before_insert_transport_vehicles$$
CREATE TRIGGER before_insert_transport_vehicles
BEFORE INSERT ON transport_vehicles
FOR EACH ROW
BEGIN
    IF NEW.vehicle_id IS NULL THEN
        SET NEW.vehicle_id = UUID();
    END IF;
END$$

-- Проверяем и создаем триггер для road_events
DROP TRIGGER IF EXISTS before_insert_road_events$$
CREATE TRIGGER before_insert_road_events
BEFORE INSERT ON road_events
FOR EACH ROW
BEGIN
    IF NEW.event_id IS NULL THEN
        SET NEW.event_id = UUID();
    END IF;
END$$

-- Проверяем и создаем триггер для user_notifications
DROP TRIGGER IF EXISTS before_insert_user_notifications$$
CREATE TRIGGER before_insert_user_notifications
BEFORE INSERT ON user_notifications
FOR EACH ROW
BEGIN
    IF NEW.notification_id IS NULL THEN
        SET NEW.notification_id = UUID();
    END IF;
END$$

DELIMITER ;

-- Проверяем структуру базы данных и показываем итог
SELECT 
    'Всего таблиц:' as 'Статистика',
    COUNT(*) as 'Значение'
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_TYPE = 'BASE TABLE'

UNION ALL

SELECT 
    'Представлений:',
    COUNT(*)
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_TYPE = 'VIEW'

UNION ALL

SELECT 
    'Триггеров:',
    COUNT(*)
FROM information_schema.TRIGGERS 
WHERE TRIGGER_SCHEMA = DATABASE()

UNION ALL

SELECT 
    'Функций:',
    COUNT(*)
FROM information_schema.routines 
WHERE routine_schema = DATABASE() 
AND routine_type = 'FUNCTION'

UNION ALL

SELECT 
    'Всего записей:',
    SUM(TABLE_ROWS)
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_TYPE = 'BASE TABLE';

-- Показываем все созданные таблицы
SELECT 
    TABLE_NAME as 'Таблица',
    TABLE_ROWS as 'Количество записей',
    ROUND(DATA_LENGTH/1024, 2) as 'Размер (КБ)',
    TABLE_TYPE as 'Тип'
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE()
ORDER BY TABLE_TYPE, TABLE_NAME;

-- Финальное сообщение
SELECT '✅ База данных системы мониторинга трафика полностью готова к работе!' as 'Статус системы';