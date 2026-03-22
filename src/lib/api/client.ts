import createFetchClient from "openapi-fetch";
import createClient from "openapi-react-query";
import type { paths } from "./schema.d.ts";

const fetchClient = createFetchClient<paths>({
  baseUrl: "http://localhost:3001", // Replace with your actual API URL
});

export const $api = createClient(fetchClient);