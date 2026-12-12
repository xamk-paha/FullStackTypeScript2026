import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type Profile = {
    id: string;
    userName: string;
    fullName: string;
    email: string;
    description: string;
} | null;

const initialState = null as Profile;

const profileSlice = createSlice({
    name: "profileSlice",
    initialState,
    reducers: {
        setProfileSlice: (_state, action: PayloadAction<Profile>) => {
            return action.payload;
        },
    },
});

export const { setProfileSlice } = profileSlice.actions;
export default profileSlice.reducer;
