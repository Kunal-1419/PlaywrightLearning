import path from "node:path";
import { FileUtils } from "../file/file.utils";

type market = 'US' | 'CA';

export class regionWiseAddess {
    static getAddressForRgionAndMarket(region: 'NAR' | 'EUR' | 'AMR' | 'APR', market : market){
        const addressMappingPath = path.resolve(
      __dirname,
      "addressData.json"
    );

        return JSON.parse(FileUtils.readFile(addressMappingPath));
    }
}