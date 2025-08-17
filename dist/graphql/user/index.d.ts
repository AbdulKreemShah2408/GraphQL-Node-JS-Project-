export declare const User: {
    typeDefs: string;
    queries: string;
    mutations: string;
    resolvers: {
        queries: {
            getUserToken: (_: any, payload: {
                email: string;
                password: string;
            }) => Promise<string>;
            getCurrentLoggedInUser: (_: any, parameters: any, context: any) => Promise<{
                id: string;
                email: string;
                firstName: string;
                lastName: string | null;
                profileImageURL: string | null;
                password: string;
                salt: string;
            } | null>;
        };
        mutations: {
            createUser: (_: any, payload: import("../../services/user.js").CreateUserPayload) => Promise<string>;
        };
    };
};
//# sourceMappingURL=index.d.ts.map