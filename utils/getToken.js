import http from "k6/http";

const hostname = "https://memopad.script.projnull.eu/api";

const userData = {
    user: "uebfiano",
    password: "heslo"
}

export function getApiToken() {
    const tokenUrl = hostname+"/auth/login";
    const profile = userData;

    const payload = {
        username: profile.user,
        password: profile.password,
    };

    const params = {
        headers: {
            "Content-Type": "application/json"
        }
    };

    const response = http.post(tokenUrl, JSON.stringify(payload), params);
    console.log('calling API token for user: '+profile.user)

    if (response.status !== 200) {
        console.error(`Failed to get API token: ${response.status} - ${response.body}`);
    }

    const responseBody = JSON.parse(response.body);
    return responseBody.token;
}

export const userDataSet = userData;