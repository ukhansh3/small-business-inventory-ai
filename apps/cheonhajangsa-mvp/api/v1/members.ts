import { traced } from "../../server/trace";
import { handleMembers } from "../../server/handlers/members";
export const GET = (req: Request) => traced("members", req, {}, (request) => handleMembers(request));
export const POST = GET;
export const PATCH = GET;
export const PUT = GET;
export const DELETE = GET;
