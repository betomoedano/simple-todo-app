import { Client, Models, TablesDB } from "react-native-appwrite";

const appwriteConfig = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
  db: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
  tables: {
    todos: "todos",
  },
};

const client = new Client()
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectId)
  .setPlatform("host.exp.exponent");

const tablesDB = new TablesDB(client);

export { appwriteConfig, client, tablesDB };

export interface Todo extends Models.Row {
  title: string;
  completed: boolean;
}
