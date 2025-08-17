import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import createApolloGraphqlServer from './graphql/index.js';
import express from "express";
import UserService from './services/user.js';
async function init() {
    const app = express();
    const PORT = Number(process.env.PORT) || 8000;
    app.use(express.json());
    app.use('/graphql', express.json(), expressMiddleware(await createApolloGraphqlServer(), { context: async ({ req }) => {
            //@ts-ignore
            const token = req.headers['token'];
            try {
                const user = UserService.decodeJWTtoken(token);
                return { user };
            }
            catch (error) {
                return {};
            }
        } }));
    app.listen(PORT, () => console.log(`Server is started at PORT:${PORT}`));
}
init();
//# sourceMappingURL=index.js.map