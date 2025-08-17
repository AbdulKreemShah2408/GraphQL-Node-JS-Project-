import JWT from "jsonwebtoken";
export interface CreateUserPayload {
    firstName: string;
    lastName?: string;
    email: string;
    password: string;
}
export interface getUserTokenPayload {
    email: string;
    password: string;
}
declare class UserService {
    private static generatateHash;
    static getUserById(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        email: string;
        firstName: string;
        lastName: string | null;
        profileImageURL: string | null;
        password: string;
        salt: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    static createUser(payload: CreateUserPayload): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        email: string;
        firstName: string;
        lastName: string | null;
        profileImageURL: string | null;
        password: string;
        salt: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    private static getUserByEmail;
    static getUserToken(payload: getUserTokenPayload): Promise<string>;
    static decodeJWTtoken(token: string): string | JWT.JwtPayload;
}
export default UserService;
//# sourceMappingURL=user.d.ts.map