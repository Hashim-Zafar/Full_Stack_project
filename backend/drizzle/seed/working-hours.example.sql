-- OPTIONAL starter data. Edit the hours to match the real rota, then run it once
-- in the Supabase SQL editor. Without working hours, no time slots are offered.
--
-- professional_id must match the staff ids in the website code (src/content/staff.js).
-- day_of_week: 0 = Monday ... 6 = Sunday
-- start_min / end_min: minutes from midnight Pakistan time (600 = 10:00, 1080 = 18:00)

INSERT INTO working_hours (professional_id, day_of_week, start_min, end_min)
SELECT staff.id, day.n, 600, 1080
FROM (VALUES ('isla'), ('sarah'), ('olivia')) AS staff(id)
CROSS JOIN generate_series(0, 4) AS day(n);

-- Example time off (a full day's leave for Sarah):
-- INSERT INTO time_off (professional_id, start_at, end_at, type)
-- VALUES ('sarah', '2026-12-10 00:00:00+05', '2026-12-11 00:00:00+05', 'leave');
