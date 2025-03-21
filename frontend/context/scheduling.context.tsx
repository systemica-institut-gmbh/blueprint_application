"use client";

import React, { createContext, useReducer } from "react";
import { SchedulingAction, SchedulingContextType, SchedulingProviderProps, SchedulingState } from "@blueprint/shared/interfaces/contextInterface";

/**
 * Creates a context for scheduling-related state management.
 */
const SchedulingContext = createContext<SchedulingContextType>({} as SchedulingContextType);
const { Provider } = SchedulingContext;

/**
 * Initial state for the Scheduling context.
 */
const initialState: SchedulingState = {
    service: null,
    user: null,
    client: null,
    slot: null,
    newOrExistUser: null
};

/**
 * Reducer function to handle scheduling state changes.
 *
 * @param {SchedulingState} state - The current state of the scheduling.
 * @param {SchedulingAction} action - The action to be processed.
 * @returns {SchedulingState} The new state after applying the action.
 */
const schedulingReducer = (state: SchedulingState, action: SchedulingAction): SchedulingState => {
    switch (action?.type) {
        case "SCHEDULING_SERVICE":
            return {
                ...state,
                service: action.payload?.hasOwnProperty("service") ? action.payload.service : state.service,
            };
        case "SCHEDULING_USER":
            return {
                ...state,
                user: action.payload?.hasOwnProperty("user") ? action.payload.user : state.user,
            };
        case "SCHEDULING_CLIENT":
            return {
                ...state,
                client: action.payload?.hasOwnProperty("client") ? action.payload.client : state.client,
            };
        case "SCHEDULING_DATA":
            return {
                ...state,
                slot: action.payload?.hasOwnProperty("slot") ? action.payload.slot : state.slot,
            };
        case "SCHEDULING_EXISTING_NEW_USER":
            return {
                ...state,
                newOrExistUser: action.payload?.hasOwnProperty("newOrExistUser") ? action.payload.newOrExistUser : state.newOrExistUser,
            };
        case "INITIAL_STATE":
            return { ...initialState };
        default:
            // Return current state if action type is not recognized
            return state;
    }
};

/**
 * SchedulingProvider component to provide scheduling context to child components.
 *
 * @param {SchedulingProviderProps} props - The props for the SchedulingProvider component.
 * @param {React.ReactNode} props.children - Child components to be rendered within the provider.
 * @returns {JSX.Element} The SchedulingProvider component wrapping its children.
 */
const SchedulingProvider: React.FC<SchedulingProviderProps> = ({ children }) => {
    // Initialize state and dispatch function using useReducer
    const [state, dispatch] = useReducer(schedulingReducer, initialState);

    // Provide the Scheduling context to child components
    return <Provider value={{ state, dispatch }}><>{children}</></Provider>;
};

export { SchedulingProvider, SchedulingContext };
