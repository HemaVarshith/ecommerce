import {
  getAPI,
  postAPI,
  putAPI,
  deleteAPI,
} from '../apiHelpers/api.ts';
import {
  BASE_URL,
  PRODUCT_API,
} from '../constants/apiConstants.ts'
 
export function getProducts(
  callback: (response: any) => void
) {
  getAPI({
    baseurl: BASE_URL,
    endpoint: PRODUCT_API,
    params: {},
    callback,
  })
}
 

export function updateProduct(
    id:number,
    product:any,
    callback:(response:any)=>void
)
    {
        putAPI({
            baseurl:BASE_URL,
            endpoint:PRODUCT_API+'/'+id,
            data:product,
            callback,
        })
    }
export function deleteProduct(
    product_id:number,
    callback:(response:any)=>void
)
    {
        deleteAPI({
            baseurl:BASE_URL,
            endpoint:PRODUCT_API+'/'+product_id,
            callback,
        })
    }

export function createProduct(
    product:any,
    callback:(response:any)=>void){
        postAPI({
            baseurl:BASE_URL,
            endpoint:PRODUCT_API,
            data:product,
            callback,
        })
    }