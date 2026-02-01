import fs from 'fs';
import path from 'path';
import os from 'os'

type level = 'Info' | 'NotMatched' | 'Error' | 'NotVisible' ; 

export class logger {
    private logDir: string;
    private logFilePath: string;
    private consoleResetcolor = '\x1b[0m';
    private consoleGreencolor = '\x1b[32m';
    private consoleRedcolor = '\x1b[31m';
    private consoleYellowcolor = '\x1b[33m';
    
    constructor(testName: string,){
        this.logDir = path.join(process.cwd(),'test-logs',testName);
        try{
            fs.mkdirSync(this.logDir, {recursive: true});
        }catch{
            console.log(this.consoleRedcolor + `Error while creating test-log file in root : ${this.error}` + this.consoleRedcolor);
        }
        this.logFilePath = path.join(this.logDir,`${testName}.log`);
        console.log('test-log directory created in root');
    }

    info(message: string){
        this.writeLog('Info', message);
    }
    notMatched(message: string){
        this.writeLog('NotMatched', message);
    }
    error(message: string){
        this.writeLog('Error', message);
    }
    consoleColor(level: level){
        switch (level){
            case 'Info': return this.consoleGreencolor;
            case 'NotMatched': return this.consoleYellowcolor;
            case 'Error': return this.consoleRedcolor;
        }
    }

    private writeLog(level: level, message: string){
        let finalLog = `${Date().toString()} - ${level} : ${message}${os.EOL}`;
        try{
            fs.appendFileSync(this.logFilePath, finalLog);
        }catch(error){
            console.log(this.consoleRedcolor + `Failed to append in this log in test-log, LOG : ${finalLog}` + this.consoleResetcolor);
        }
        finalLog = `${Date().toString()} - ${level} : ${message}`;
        console.log(this.consoleColor(level) + finalLog + this.consoleResetcolor);
    }

}