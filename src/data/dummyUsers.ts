export interface DummyUser {
  email: string;
  password: string;
}

export const dummyUsers: DummyUser[] = [
  {
    email: 'reynard@gmail.com',
    password: '123456',
  },
];

export const findDummyUser = (email: string, password: string): DummyUser | undefined =>
  dummyUsers.find((u) => u.email === email && u.password === password);
