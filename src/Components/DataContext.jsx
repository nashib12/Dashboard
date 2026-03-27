import React, { createContext, useEffect, useReducer} from 'react'

const DataContext = createContext();

const initalState = {
    content : [],
    isLoading : false,
    yearlyData : {},
    attendance : {},
}

function reducer(state, action) {
    switch(action.type){
        case "SET_LOADING" :
            return{...state, isLoading : true};
        case "SET_DATA":
            return {...state, content:action.payload, isLoading:false};
        case "SET_YEARLY_DATA":
            return {...state, yearlyData: state.content.find(item => item.academicYear === action.payload) };
        case "SET_ATTENDANCE":
            return{ ...state, attendance : state.yearlyData.attendance};
        default:
            return state;
    }
};

export function ContextProvider({children}) {
    const [ { content, isLoading, yearlyData, attendance } , dispatch ] = useReducer(reducer, initalState);

    useEffect(() => {
      async function fetchData() {
        try {
          dispatch({ type:"SET_LOADING"});
          const response = await fetch("/Data/school-data.json");
          const data = await response.json();
          dispatch({ type:"SET_DATA", payload:data.schoolData});
          dispatch({ type: "SET_YEARLY_DATA", payload: "2021-2022" });
          dispatch({ type: "SET_ATTENDANCE" });
        } catch (error) {
          console.log(error);
        } 
      }
      fetchData();
    }, []);

    return (
        <DataContext.Provider value={{ content, dispatch, isLoading, yearlyData, attendance }}>
            { children }
        </DataContext.Provider>
    )
};


export default DataContext;