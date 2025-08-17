import UserService from "../../services/user.js";
const queries = { getUserToken: async (_, payload) => {
        const token = await UserService.getUserToken({ email: payload.email, password: payload.password, });
        return token;
    },
    getCurrentLoggedInUser: async (_, parameters, context) => {
        if (context && context.user) {
            const id = context.user.id;
            const user = await UserService.getUserById(id);
            return user;
        }
        throw new Error("Who dont know error");
    }
};
const mutations = { createUser: async (_, payload) => {
        const res = await UserService.createUser(payload);
        return res.id;
    } };
export const resolvers = { queries, mutations };
//# sourceMappingURL=resolvers.js.map