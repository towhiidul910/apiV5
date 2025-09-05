"use strict";
// import { Request, Response, NextFunction, RequestHandler } from "express";
// import { ZodTypeAny } from "zod";
Object.defineProperty(exports, "__esModule", { value: true });
// export const validate = <TBody = unknown, TParams = unknown, TQuery = unknown>(
//   schema: ZodTypeAny
// ): RequestHandler => {
//   return (req, res, next) => {
//     const parsed = schema.safeParse({
//       body: req.body,
//       params: req.params,
//       query: req.query
//     });
//     if (!parsed.success) {
//       return next(parsed.error);
//     }
//     // Attach validated data safely
//     (req as any).validated = parsed.data as {
//       body: TBody;
//       params: TParams;
//       query: TQuery;
//     };
//     next();
//   };
// };
// export const validate = <TBody = unknown, TParams = unknown, TQuery = unknown>(schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => {
//   const parsed = schema.safeParse({
//     body: req.body,
//     params: req.params,
//     query: req.query
//   })
//   if (!parsed.success) {
//     return next(parsed.error) // send zod error to error handler
//   }
//   (req as any).validated = parsed.data as {
//     body: TBody;
//     params: TParams;
//     query: TQuery;
//   }
//   next();
// }
// export const validate4 =
//   <TBody = unknown, TParams = unknown, TQuery = unknown>( // the unknown are default value , incase if we dont provide the params,
//     schema: ZodTypeAny
//   ) =>
//   (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const parsed = schema.safeParse({
//         body: req.body,
//         params: req.params,
//         query: req.query,
//       });
//       // safeParse isn't gonna throw error so we can catch it in this try catch error so we are sending the error to next
//       if (!parsed.success) {
//         // ❌ validation failed, forward the error
//         return next(parsed.error);
//       }
//       req.validated = parsed.data as {
//         body: TBody;
//         params: TParams;
//         query: TQuery;
//       };
//       next();
//     } catch (err) {
//       // If Zod validation fails
//       if (err instanceof ZodError) {
//         // Flatten Zod errors nicely
//         // const ZodError = err as Error;
//         const failedErrors = err.format()
//         return res.status(400).json({
//           error: {
//             type: "Validation Error",
//             message: err.message
//           }
//         })
//       }
//       return res.status(500).json({
//         error: {
//           type: "Unknown Error",
//           message: "Something went wrong"
//         }
//       })
//       // ! what is the difference between next()  and next(err) 
//       // next(err);
//     }
//   };
// export const validate3 =
//   <TBody = unknown, TParams = unknown, TQuery = unknown>( // the unknown are default value , incase if we dont provide the params,
//     schema: ZodTypeAny
//   ) =>
//   (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const parsed = schema.parse({
//         body: req.body,
//         params: req.params,
//         query: req.query,
//       });
//       req.validated = parsed as {
//         body: TBody;
//         params: TParams;
//         query: TQuery;
//       };
//       next();
//     } catch (err) {
//       next(err);
//     }
//   };
// // Same thing, named differently
// export function validate2<TBody = unknown, TParams = unknown, TQuery = unknown>(
//   schema: ZodTypeAny
// ) {
//   return (req: Request, res: Response, next: NextFunction) => {
//     try {
//       schema.parse({
//         body: req.body as TBody,
//         params: req.params as TParams,
//         query: req.query as TQuery,
//       });
//       next();
//     } catch (err) {
//       //   if (err instanceof ZodError) {
//       //     // res.status(400).json({ errors: err.errors });
//       //   } else {
//       //     next(err);
//       //   }
//     }
//   };
// }
