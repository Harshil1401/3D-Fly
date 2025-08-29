import { createSlice } from "@reduxjs/toolkit";

const initialValue = {
    products: [],
    loading: false,
};

const productSlice = createSlice({
    name: "product",
    initialState: initialValue,
    reducers: {
        setProducts: (state, action) => {
            state.products = [...action.payload];
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
});

export const { setProducts, setLoading } = productSlice.actions;
export default productSlice.reducer;


// changes made.// This code defines a Redux slice for managing product data, including a list of products and a loading state.