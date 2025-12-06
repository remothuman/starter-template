import { Hono } from "hono";
import { auth } from "./auth";

export const api = new Hono();


api.get('/', async (c) => {
    const session = await auth.api.getSession({
        headers: c.req.raw.headers
    }) // can also do this in middleware, reject if no session
    return c.json({ message: `Hello ${session?.user?.name || "Friend"}`, session })
});

