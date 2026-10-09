-- OPCION A: Promover a admin por email (reemplaza el email con el tuyo)
update public.profiles
set role = 'admin'
where email = 'admin@gmail.com';

-- OPCION B: Promover a admin por ID de usuario
-- update public.profiles
-- set role = 'admin'
-- where id = 'uuid-del-usuario-aqui';

-- Verificar que se aplico correctamente
select id, email, full_name, role
from public.profiles
where role = 'admin';
