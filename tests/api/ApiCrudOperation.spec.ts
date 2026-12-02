import { test, expect } from "@playwright/test";

test("Perform GET API Call", async ({ request }) => {
  const baseUrl = "https://reqres.in/api/";

  const response = await request.get(`${baseUrl}users?page=2`, {
    headers: {
      "x-api-key": "free_user_3MpGmtIV7eTcAYxx66WkqQLPDA7",
    },
  });

  // Validate the response status code
  expect(response.status()).toBe(200);
});

test("Create a new user via POST API Call", async ({ request }) => {
  const baseUrl = "https://reqres.in/api/";
  const response = await request.post(`${baseUrl}users`, {
    headers: {
      "x-api-key": "free_user_3MpGmtIV7eTcAYxx66WkqQLPDA7",
    },
    data: {
      name: "morpheus",
      job: "leader",
    },
  });

  expect(response.status()).toBe(201);
});
