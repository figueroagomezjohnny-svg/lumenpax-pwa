-- Migración: 20261109_unify_saints.sql
-- Eliminación de registros duplicados o variantes redundantes en saints_catalog
DELETE FROM saints_translations WHERE saint_id IN (
  '33893278-1fe9-4ffa-adb5-85d5f6e25206',
  '1aff4709-370f-496e-9775-94dc091ddb58',
  '9c126919-5d71-4da3-8257-d160f97a1d26',
  '53398519-0f60-4e19-9d86-2f488cca1942',
  '390dd622-cce0-469a-ad3d-58e51f5c5cf1',
  'a93b5bec-4b06-4f3b-966b-5235a19a3838',
  '9559bbe4-4a17-41c0-94ec-e7768e07f11a',
  'a5c01604-724f-4231-832f-61ad8ddc4a7a',
  '12e1bbdd-e108-4fdf-8560-34c24053151f',
  '5c912ee3-9e74-4dd6-ab6f-3678e0039321',
  'd322de28-0674-4bfa-9d2e-1e31e9f0682b',
  '8e250f0c-9bf6-42b6-8cb9-0ab14c48c665',
  '22967ba1-878d-490c-a14a-3c1c99c7ca64',
  '9255f331-6343-4e86-9d43-bf085759428f',
  'a0c96c21-64bb-4e45-845e-5a4d0f67ef88',
  'c2d9939d-61e1-4891-8a96-8a6eceb27ca6',
  '950aa6df-f543-4825-85bc-94ead6e3802f',
  '2b2bbb2c-4159-4440-9b22-d7cb6d1f2151',
  '60365c47-6eaa-44a2-a7c2-62a93da938e9'
);

DELETE FROM saints_catalog WHERE id IN (
  '33893278-1fe9-4ffa-adb5-85d5f6e25206',
  '1aff4709-370f-496e-9775-94dc091ddb58',
  '9c126919-5d71-4da3-8257-d160f97a1d26',
  '53398519-0f60-4e19-9d86-2f488cca1942',
  '390dd622-cce0-469a-ad3d-58e51f5c5cf1',
  'a93b5bec-4b06-4f3b-966b-5235a19a3838',
  '9559bbe4-4a17-41c0-94ec-e7768e07f11a',
  'a5c01604-724f-4231-832f-61ad8ddc4a7a',
  '12e1bbdd-e108-4fdf-8560-34c24053151f',
  '5c912ee3-9e74-4dd6-ab6f-3678e0039321',
  'd322de28-0674-4bfa-9d2e-1e31e9f0682b',
  '8e250f0c-9bf6-42b6-8cb9-0ab14c48c665',
  '22967ba1-878d-490c-a14a-3c1c99c7ca64',
  '9255f331-6343-4e86-9d43-bf085759428f',
  'a0c96c21-64bb-4e45-845e-5a4d0f67ef88',
  'c2d9939d-61e1-4891-8a96-8a6eceb27ca6',
  '950aa6df-f543-4825-85bc-94ead6e3802f',
  '2b2bbb2c-4159-4440-9b22-d7cb6d1f2151',
  '60365c47-6eaa-44a2-a7c2-62a93da938e9'
);

-- Actualización de rangos canónicos oficiales (Beato -> Santo)
UPDATE saints_catalog 
SET canonical_name = 'San Carlo Acutis' 
WHERE canonical_name ILIKE '%Carlo Acutis%';

UPDATE saints_translations 
SET title = 'San Carlo Acutis' 
WHERE title ILIKE '%Beato Carlo Acutis%';

UPDATE saints_catalog 
SET canonical_name = 'Santa María Antonia de San José (Mama Antula)' 
WHERE canonical_name ILIKE '%María Antonia de San José%';

UPDATE saints_catalog 
SET canonical_name = 'San José Gregorio Hernández' 
WHERE canonical_name ILIKE '%José Gregorio Hernández%';
