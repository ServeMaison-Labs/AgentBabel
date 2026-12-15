import {run} from '../engine.mjs';console.log(JSON.stringify({schema:'agentbabel-benchmark-v1',runs:[1,2,3,4,5,6,7,8,9,10].map(s=>run(s,500))},null,2));
