
import { Test } from "../entities/test.entity";


export interface TestsOfTestSeriesResponse{
    tests:Test[],
    testSeries:{
        id:string,
        name:string
    },
    count:number
}