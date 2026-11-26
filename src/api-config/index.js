import axios from "axios";
import { getCookie } from "@/utils/cookies";

const BASE_URL = "http://localhost:8080";

const ACCESS_TOKEN = 'ACCESS_TOKEN';

// method => Phương thức gọi API
// path => Endpoint của api (@GetMapping("/"))
// data => body của api

const request = async ({
    method = 'GET',
    path,
    data
}) => {
    try{
        let requestData = {
            method: method,
            baseURL: BASE_URL,
            url: path,
            headers: {
                "Content-Type": "application/json"
            }
        };
        const token = getCookie(ACCESS_TOKEN);
        if(token){
            requestData = {
                ...requestData,
                headers: {
                    ...requestData.headers,
                    Authorization: `Bearer ${token}`
                }
            }
        }
        if(data){
            requestData = {
                ...requestData,
                data: JSON.stringify(data),
            };
        }
        const responseData = await axios(requestData);
        return responseData.data
    }catch(e){
        console.log(e);
        return null;
    }
}

export {request, ACCESS_TOKEN};