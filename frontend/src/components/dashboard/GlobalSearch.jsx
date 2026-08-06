import { useState } from "react";
import { Search } from "lucide-react";

import { search } from "../../services/searchService";

export default function GlobalSearch(){

    const [query,setQuery]=useState("");

    const [results,setResults]=useState([]);

    async function handleSearch(e){

        const value=e.target.value;

        setQuery(value);

        if(value.length<2){

            setResults([]);

            return;

        }

        const data=await search(value);

        setResults(data);

    }

    return(

        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex items-center gap-3">

                <Search/>

                <input

                    className="border rounded-lg p-3 flex-1"

                    placeholder="Search Projects..."

                    value={query}

                    onChange={handleSearch}

                />

            </div>

            <div className="mt-5 space-y-3">

                {results.map((item,index)=>(

                    <div
                        key={index}
                        className="border rounded-lg p-3"
                    >

                        <div className="font-bold">

                            {item.title}

                        </div>

                        <div className="text-sm text-gray-500">

                            {item.description}

                        </div>

                        <div className="text-blue-600">

                            {item.status}

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}