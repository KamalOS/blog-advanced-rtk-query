import axios from "@/axios"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

const initialState = []

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    try {
        const response = await axios.get("users")
        return response.data
    } catch (err) {
        return err.message
    }
})

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(fetchUsers.fulfilled, (state, action) => {
            return action.payload // this will override the state, and this good to prevent duplicating users
        })
    },
})

export const selectAllUsers = (state) => state.users

export const selectUserById = (state, userId) =>
    state.users.find((user) => Number(user.id) === userId)

export default usersSlice.reducer
