import { describe, test } from "vitest";
import MyAwosomeApp from "./MyAwosomeApp";
import {render} from '@testing-library/react';

describe('MyAwosomeApp', () => {
    test("should render firtName and lastName", () => {
     const algo = render(<MyAwosomeApp/>);
     console.log(algo);
     

    })
})