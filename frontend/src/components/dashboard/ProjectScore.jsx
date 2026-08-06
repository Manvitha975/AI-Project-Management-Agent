import { useDashboard } from "../../hooks/useDashboard";

export default function ProjectScore() {

    const { data } = useDashboard();

    let score = 100;

    score -= data?.high_priority * 15;

    score -= data?.planning * 5;

    score = Math.max(score, 0);

    return (

        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl shadow p-6 text-white">

            <h2 className="text-xl font-bold">

                🤖 AI Project Score

            </h2>

            <div className="text-6xl font-bold mt-6">

                {score}%

            </div>

            <div className="w-full bg-white/30 rounded-full h-3 mt-6">

                <div

                    className="bg-white h-3 rounded-full"

                    style={{

                        width:`${score}%`

                    }}

                />

            </div>

            <p className="mt-5 text-lg">

                {

                    score>90

                    ?"Excellent"

                    :score>75

                    ?"Good"

                    :"Needs Attention"

                }

            </p>

        </div>

    );

}