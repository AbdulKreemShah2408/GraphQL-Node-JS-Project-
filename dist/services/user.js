import { createHmac, randomBytes } from "node:crypto";
import JWT from "jsonwebtoken";
import { prismaClient } from "../lib/db.js";
const JWT_SECRET = "$uperM@n@123";
class UserService {
    static generatateHash(salt, password) {
        const hasedPassword = createHmac("sha256", salt).update(password).digest("hex");
        return hasedPassword;
    }
    static getUserById(id) {
        return prismaClient.user.findUnique({ where: { id } });
    }
    static createUser(payload) {
        const { firstName, lastName, email, password } = payload;
        const salt = randomBytes(32).toString("hex");
        const hasedPassword = UserService.generatateHash(salt, password);
        return prismaClient.user.create({
            data: {
                firstName,
                lastName: lastName || null,
                email,
                salt,
                password: hasedPassword
            },
        });
    }
    static getUserByEmail(email) {
        return prismaClient.user.findUnique({ where: { email } });
    }
    static async getUserToken(payload) {
        const { email, password } = payload;
        if (!email)
            throw new Error("Email is required");
        if (!password)
            throw new Error("Password is required");
        const user = await UserService.getUserByEmail(email);
        if (!user)
            throw new Error('user not found');
        const userSalt = user.salt;
        const userHasedPassword = UserService.generatateHash(userSalt, password);
        if (userHasedPassword !== user.password) {
            throw new Error("incorrect password");
        }
        //Gen Token
        const token = JWT.sign({ id: user.id, email: user.email }, JWT_SECRET);
        return token;
    }
    static decodeJWTtoken(token) {
        return JWT.verify(token, JWT_SECRET);
    }
}
export default UserService;
//# sourceMappingURL=user.js.map