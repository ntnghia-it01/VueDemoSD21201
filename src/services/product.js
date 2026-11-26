import { request } from "@/api-config";

const getProductHome = async ()=>{
    return request({
        method: 'GET',
        path: '/products'
    });
}

export {getProductHome};