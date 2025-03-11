# Role-Based Access Control (RBAC) and authRole Middleware

## Role-Based Access Control (RBAC)

Role-Based Access Control (RBAC) is an approach to access control where permissions to access certain resources or execute specific actions are granted based on the roles assigned to users. RBAC allows organizations to enforce security policies by restricting access to users based on their roles, which represent their responsibilities and authority within the system.

In the context of a blueprint_application, RBAC is enabled by `authRole` middleware.

## authRole Middleware Parameters

The `authRole` middleware is a flexible function designed to control route access based on user roles. It requires two parameters:

```typescript
authRole(roles: number[], negRoles?: number[])
```

1. **`roles` (required)**:

   - **Type**: `number[]`
   - **Description**: Specifies the list of allowed roles for accessing the route.
   - **Usage**:
     - If a user’s `userRole` matches any role in this array, they are granted access (unless overridden by `negRoles`).
     - **Special Role `-1`**: If `roles` includes `-1`, it signifies "all-access," meaning any authenticated user can access the route regardless of their specific `userRole`. This is useful for endpoints that should be open to all authenticated users.
   - **Examples**:
     - `authRole([1, 2, 3])`: Only allows users with roles `1`, `2`, or `3` to access the route.
     - `authRole([-1])`: Allows all authenticated users to access the route, regardless of their role.

2. **`negRoles` (optional)**:
   - **Type**: `number[]`
   - **Description**: Specifies the list of roles that are explicitly denied access to the route, regardless of the `roles` array.
   - **Usage**:
     - If a user’s `userRole` matches any role in this array, they are denied access, even if their role is in the `roles` array.
     - This parameter enables precise control by specifying roles that should be excluded, even when `roles` includes `-1` (all-access).
   - **Examples**:
     - `authRole([-1], [4])`: Allows all authenticated users to access the route, except those with `userRole` `4`.

---

## Examples of Using authRole Middleware

Here are some common configurations for the `authRole` middleware in route definitions:

### 1. Allow Specific Roles Only

```typescript
router.get("/getAll", authRole([1, 2, 3]), getAllPages);
```

- **Access Control**: Only users with roles `1`, `2`, or `3` are permitted access to the `/getAll` route.
- **Explanation**:
  - The `authRole` middleware is configured with `[1, 2, 3]` as the allowed roles.
  - The middleware checks if the `userRole` of the authenticated user is one of these values.
  - If the `userRole` matches `1`, `2`, or `3`, the user is authorized, and the `getAllPages` handler will execute.
  - Users with roles outside this list will receive a `401 Unauthorized` response with the message "Unauthorized! Required Role is not present in the User!"

**Use Case**: This configuration is ideal for endpoints restricted to users with specific roles, such as different levels of administrators or users with elevated permissions.

---

### 2. Allow All Authenticated Users

```typescript
router.get("/getAll", authRole([-1]), getAllPages);
```

- **Access Control**: All authenticated users are allowed access to the `/getAll` route, regardless of their specific role.
- **Explanation**:
  - The `authRole` middleware is configured with `[-1]` in the `roles` array, which serves as an "all-access" identifier.
  - When `roles` contains `-1`, the middleware automatically authorizes any authenticated user.
  - As long as the user has a valid token, they are permitted access, and the `getAllPages` handler will execute.

**Use Case**: This setup is suitable for routes that should be accessible to all authenticated users, such as general user dashboards or profile endpoints where any logged-in user can view their own information.

---

### 3. Allow All Authenticated Users Except Specific Role(s)

```typescript
router.get("/getAll", authRole([-1], [4]), getAllPages);
```

- **Access Control**: All authenticated users except those with a `userRole` of `4` are permitted access to the `/getAll` route.
- **Explanation**:
  - The `authRole` middleware is configured with `[-1]` in the allowed roles, meaning it will initially authorize all authenticated users.
  - The `negRoles` parameter `[4]` specifies roles that should be denied access, even if the user is otherwise authenticated.
  - In this case, if a user has a `userRole` of `4`, the `authorized` variable will be set to `false`, and they will receive a `401 Unauthorized` response.
  - All other authenticated users without `userRole` `4` will be allowed to access `getAllPages`.

**Use Case**: This configuration is useful for routes open to all users except certain specific roles, such as blocking access for particular user groups or roles temporarily suspended from accessing certain resources.

---

These configurations showcase the versatility of the `authRole` middleware, which can accommodate different access control requirements. This includes precise control over which roles are permitted, support for unrestricted access to all authenticated users, and exclusion of specific roles.
