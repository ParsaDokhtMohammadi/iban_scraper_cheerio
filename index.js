import axios from "axios"
import * as cheerio from "cheerio"
import * as fs from "fs"

const url ="https://www.iban.com/exchange-rates"
let currencies = {}
async function fetchData() {
    const {data} = await axios.get(url)
    const $ = cheerio.load(data)
    $("table.table-bordered.table-hover.downloads > tbody > tr").each((index,element)=>{
        let tr = $(element)
        const [key , ...detail] = tr.find("td").toArray().map(td=>$(td).text().replace("\t",""))
        currencies[key] = detail
    })
    //inspect was not allowed on the website
    // fs.writeFileSync("iban.html",data,"utf-8")
    fs.writeFileSync("currency.json",JSON.stringify(currencies,null,4),"utf-8")

}
fetchData()