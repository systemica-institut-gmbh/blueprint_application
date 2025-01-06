import { SchedulingAction, SchedulingContextType, SchedulingProviderProps, SchedulingState } from "@shared/interfaces/contextInterface";
import React, { createContext, useReducer } from "react";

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
    appointment: null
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
                service: action?.payload?.service ?? state.service,
            };
        case "SCHEDULING_USER":
            return {
                ...state,
                user: action?.payload?.user ?? state.user,
            };
        case "SCHEDULING_APPOINTMENT":
            return {
                ...state,
                appointment: action?.payload?.appointment ?? state.appointment,
            };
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
    return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { SchedulingProvider, SchedulingContext };
