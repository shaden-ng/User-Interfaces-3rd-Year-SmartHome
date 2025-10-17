export type Role = 'user' | 'admin';

export type User = {
    username: string,
    role: Role,
    profilePicture: string,
}