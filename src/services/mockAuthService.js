const MOCK_USERS = [
  {
    id: 1,
    name: "Admin Dibimbing",
    email: "admin@example.com",
    password: "123",
    role: "admin",
  },
  {
    id: 2,
    name: "User Biasa",
    email: "user@example.com",
    password: "123",
    role: "user",
  },
];

export async function login(email, password) {
  // Simulasi delay jaringan API (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));

  const foundUser = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

  if (!foundUser) {
    throw new Error("Email atau password salah");
  }

  // Kembalikan data user tanpa password
  const { password: _, ...userWithoutPassword } = foundUser;
  return userWithoutPassword;
}
