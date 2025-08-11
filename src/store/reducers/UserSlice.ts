import type {IUser} from "@/models/IUser.ts";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {fetchUsers} from "@/store/reducers/ActionCreator";

interface UserState {
    users: IUser[],
    isLoading: boolean,
    error: string,
}

const initialState: UserState = {
    users: [],
    isLoading: false,
    error: '',
}

export const userSlice = createSlice({
    name: 'user', initialState, reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.fulfilled, (state, action: PayloadAction<IUser[]>) => {
            state.users = action.payload;
            state.error = '';
            state.isLoading = false;
        })

        builder.addCase(fetchUsers.pending, (state) => {
            state.isLoading = true;
        })

        builder.addCase(fetchUsers.rejected, (state, action: PayloadAction<string>) => {
            state.error = action.payload;
            state.isLoading = false;
        })
    }
});

export const userReducer = userSlice.reducer;