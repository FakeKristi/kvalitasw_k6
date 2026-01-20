import { check } from "k6";
import http from "k6/http";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.2/index.js';
import { getApiToken } from "../utils/getToken.js";
import { sleep } from 'k6';

let apiToken;

const hostname = "https://memopad.script.projnull.eu/api"

export const options = {
    stages: [
        { target: 1, duration: '5s' }
        // { target: 10, duration: '60s' }
    ],
    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: ['p(90) < 10000'],
    }
};

export function setup() {
    const token = getApiToken();

    if (!token) {
        console.error("Token acquisition failed.");
        return { token: null };
    }else {
        console.log("API Token successfully fetched");
        console.log("*************************************");
    }

    return { token };
};

export default function (data) {
    apiToken = data.token;

    let params = {
        headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json'},
    };

    let body = {
        "name": new Date().getTime().toLocaleString()
    };

    let folderId = 16;

    let resTasks = http.post(hostname+"/folders/"+folderId+"/create", JSON.stringify(body), params);

    let getTask = http.get(hostname+"/folders/"+JSON.parse(resTasks.body).id, params);

    let removeTasks = http.del(hostname+"/folders/"+JSON.parse(resTasks.body).id+"/delete", null, params);


//Print positive respone
    console.log(`POST status response status: ${resTasks.status}`);
    console.log("*************************************");
    console.log(`GET status response status: ${getTask.status}`);
    console.log("*************************************");
    console.log(`DELETE status response status: ${removeTasks.status}`);
    console.log("*************************************");

    if (resTasks.status !== 200) {
        const timestamp = new Date().toISOString();
        console.log(`[${timestamp}] Request sent`);
        console.error(`Failed response: ${resTasks.status} - ${resTasks.body}, VU ${__VU} - Iterace ${__ITER}`);
    }

    check(resTasks, {
        "is status 200": (r) => r.status === 200
    })

    sleep(1);
};

export function handleSummary(data) {
    return {
        stdout: textSummary(data, { indent: " ", enableColors: true }),
        "report/summary.html": htmlReport(data)
    };
};