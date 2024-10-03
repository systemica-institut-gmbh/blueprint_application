import React, {createContext, useReducer, useEffect, useMemo, useContext} from "react";
import { TicketCountAction, TicketContextType, TicketProviderProps, TicketCountState } from "@shared/interfaces/ticketInterface";
import { getTicketStatsCount } from "../../frontend/services/ticket/ticketService";
import {AuthContext} from "./auth.context"; // Assuming you have a service to fetch this data

/**
 * Creates a Ticket context to be used throughout the application.
 */
const TicketContext = createContext<TicketContextType | undefined>(undefined);
const { Provider } = TicketContext;

/**
 * Initial state for the Ticket context.
 */
const initialState: TicketCountState = {
    totalTicketsByStatus: {
        total: 0,
        open: 0,
        inProgress: 0,
        followUp: 0,
        closed: 0,
        archived:0,
        discussion:0
    },
    ownersTicketsByStatus: {
        total: 0,
        open: 0,
        inProgress: 0,
        followUp: 0,
        closed: 0,
        archived:0,
        discussion:0
    },
    loading: true,
    error: null,
};

/**
 * Reducer function to handle Ticket state changes.
 *
 * @param {TicketCountState} state - The current state.
 * @param {TicketCountAction} action - The action to be processed.
 * @returns {TicketCountState} The new state after applying the action.
 */
const ticketReducer = (state: TicketCountState, action: TicketCountAction): TicketCountState => {
    switch (action?.type) {
        case "FETCH_TICKET_STATS_SUCCESS":
            return {
                ...state,
                totalTicketsByStatus: action?.payload?.totalTicketsByStatus ?? state.totalTicketsByStatus,
                ownersTicketsByStatus: action?.payload?.ownersTicketsByStatus ?? state.ownersTicketsByStatus,
                loading: false,
                error: null,
            };
        case "FETCH_TICKET_STATS_ERROR":
            return {
                ...state,
                loading: false,
                error: action?.payload?.error ?? state.error,
            };
        case "RESET_TICKET_STATS":
            return {
                ...initialState,
            };
        default:
            return state;
    }
};

/**
 * TicketProvider component to provide Ticket context to child components.
 *
 * @param {TicketProviderProps} props - The props for the TicketProvider component.
 * @param {React.ReactNode} props.children - Child components to be rendered within the provider.
 * @returns {JSX.Element} The TicketProvider component wrapping its children.
 */
const TicketProvider: React.FC<TicketProviderProps> = ({ children }) => {
    // Initialize state and dispatch function using useReducer
    const [state, dispatch] = useReducer(ticketReducer, initialState);
    const { state: AuthState } = useContext(AuthContext)|| {
        state: { userData: null },
      };;
    const _id = AuthState?.userData?._id;
    const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

    useEffect(() => {
        // Fetch ticket statistics when the component is mounted
        const fetchTicketStats = async (instantFetch:boolean) => {
            try {
                const data = await getTicketStatsCount(_id,instantFetch); // Fetch stats from API
                dispatch({
                    type: "FETCH_TICKET_STATS_SUCCESS",
                    payload: {
                        totalTicketsByStatus: data.data.data.totalTicketsByStatus,
                        ownersTicketsByStatus: data.data.data.ownersTicketsByStatus,
                    },
                });
            } catch (error) {
                if (error instanceof Error) {
                    dispatch({
                        type: "FETCH_TICKET_STATS_ERROR",
                        payload: { error: error.message },  // Safely access `message` property
                    });
                } else {
                    // Handle non-Error cases, e.g., when `error` is a string or something else
                    dispatch({
                        type: "FETCH_TICKET_STATS_ERROR",
                        payload: { error: String(error) },  // Fallback if it's not an instance of `Error`
                    });
                }
            }
            
        };
        fetchTicketStats(true);
        //uncomment this to enable polling
        const intervalId =setInterval(()=>{
            fetchTicketStats(false);
        },60000)
        return () => {
            console.log("Clearing interval");
            if (intervalId) clearInterval(intervalId);
        };
    }, [AuthState]);

    // Provide the Ticket context to child components
    return <Provider value={value}>{children}</Provider>;
};

export { TicketProvider, TicketContext };
