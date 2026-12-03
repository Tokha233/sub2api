-- Called only against the dedicated synthetic VM database. UI_USER is the
-- ordinary user created through the admin API for this test.
BEGIN;
DELETE FROM payment_audit_logs WHERE order_id::text IN (SELECT id::text FROM payment_orders WHERE id BETWEEN 788001 AND 788019);
DELETE FROM payment_orders WHERE id BETWEEN 788001 AND 788019;
UPDATE users SET balance=100 WHERE id=UI_USER AND email='orders-reader@example.test';
INSERT INTO payment_provider_instances(id,provider_key,name,config,supported_types,enabled,refund_enabled,allow_user_refund)
 VALUES(788000,'stripe','Offline orders fixture','{}','stripe',true,true,true) ON CONFLICT(id) DO NOTHING;
INSERT INTO payment_orders(id,user_id,user_email,user_name,user_notes,amount,pay_amount,fee_rate,bonus_amount,status,
    payment_type,provider_key,provider_instance_id,recharge_code,out_trade_no,expires_at,created_at,updated_at,
    refund_amount,refund_requested_at,refund_request_reason,order_type)
SELECT 788000+n, CASE WHEN n=15 THEN UI_ADMIN ELSE UI_USER END,
    CASE WHEN n=15 THEN 'operator@example.test' ELSE 'orders-reader@example.test' END,
    'Orders Fixture','Synthetic note',30,28.45,1.25,2.50,kind,'stripe','stripe',
    CASE WHEN n=16 THEN NULL ELSE '788000' END,
    'UI-CODE-'||n,'UI-ORDER-'||n,'2027-01-01T00:00:00Z',TIMESTAMPTZ '2026-10-04T06:00:00Z'+n*INTERVAL '1 minute',
    '2026-10-04T06:30:00Z', CASE WHEN kind='PARTIALLY_REFUNDED' THEN 5.25 WHEN kind='REFUNDED' THEN 30 WHEN kind='REFUND_REQUESTED' THEN 8.50 ELSE 0 END,
    CASE WHEN kind='REFUND_REQUESTED' THEN TIMESTAMPTZ '2026-10-05T08:00:00Z' END,
    CASE WHEN kind='REFUND_REQUESTED' THEN 'Recorded fixture reason' END,CASE WHEN n=17 THEN 'subscription' ELSE 'balance' END
FROM (VALUES (1,'PENDING'),(2,'PAID'),(3,'RECHARGING'),(4,'COMPLETED'),(5,'EXPIRED'),(6,'CANCELLED'),
    (7,'FAILED'),(8,'REFUND_REQUESTED'),(9,'REFUNDING'),(10,'REFUND_PENDING'),(11,'REFUNDED'),
    (12,'PARTIALLY_REFUNDED'),(13,'REFUND_FAILED'),(14,'FUTURE_STATUS'),(15,'COMPLETED'),(16,'COMPLETED'),(17,'COMPLETED'),(18,'PENDING')) AS cases(n,kind);
INSERT INTO payment_audit_logs(order_id,action,detail,operator,created_at)
 VALUES ('788008','UI_ORDER_REVIEW','{"note":"isolated example"}','admin','2026-10-06T07:00:00Z');
COMMIT;
