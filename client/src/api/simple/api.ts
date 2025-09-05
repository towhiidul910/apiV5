import { User } from "@/types/prismaTypes";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({baseUrl}),
    tagTypes: ["Users"],

    endpoints: (builder) => ({
        //Get Users
        simpleGetUsers: builder.query<User[], void>({
            query: () => "users/simple",
            providesTags: ["Users"]
        }),
        // post
        simplePostUser: builder.mutation<User, Partial<User>>({
            query: (newUser) => ({
                url: "users/simple",
                method: "POST",
                body: newUser
            }),
            invalidatesTags: ["Users"]
        }),
        // delete
        simpleDeleteUser: builder.mutation<User, string>({
            query: (fakeId) => ({
                url: `users/simple/${fakeId}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Users"]
        }),
        // put
        simpleUpdateUser: builder.mutation<User, Partial<User>>({
            query: ({fakeId, data}) => ({
                url: `users/simple/${fakeId}`,
                method: "PUT",
                body: data
            }),
            invalidatesTags: ["Users"]
        })
    })
})

export const {
    useSimpleGetUsersQuery,
    useSimplePostUserMutation,
    useSimpleDeleteUserMutation,
    useSimpleUpdateUserMutation
} = apiSlice