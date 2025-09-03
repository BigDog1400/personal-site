import { Client } from "@notionhq/client";

const notion = new Client({
  auth: import.meta.env.NOTION_API_KEY,
});

export async function post({ request }: { request: Request }) {
  try {
    const { name, email, message } = await request.json();
    await notion.pages.create({
      parent: {
        database_id: import.meta.env.NOTION_DATABASE_ID!,
      },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        Email: {
          email: email,
        },
        Message: {
          rich_text: [
            {
              text: {
                content: message,
              },
            },
          ],
        },
      },
    });
    return new Response(JSON.stringify({ msg: "Success" }), {
      status: 201,
    });
  } catch (error) {
    return new Response(JSON.stringify({ msg: "There was an error" }), {
      status: 500,
    });
  }
}
