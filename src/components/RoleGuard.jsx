export default function RoleGuard({ allow=[], fallback=null, children }){

  const userRole = ['admin', 'empleado'] 

  if (allow.length > 0 && !allow.includes(userRole)) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

