import { Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import fs from 'fs';
import path from 'path';

class PerTestReporter implements Reporter {
  onTestEnd(test: TestCase, result: TestResult) {
    const testName = test.title.replace(/[^a-zA-Z0-9_-]/g, '_');
    const testFile = path.basename(test.location.file, '.spec.ts');

    const outputDir = 'playwright-report/custom-reports';
    fs.mkdirSync(outputDir, { recursive: true });

    const filePath = path.join(
      outputDir,
      `${testFile}__${testName}.json`
    );

    fs.writeFileSync(
      filePath,
      JSON.stringify(
        {
          test: test.title,
          file: test.location.file,
          status: result.status,
          duration: result.duration,
          error: result.error?.message,
        },
        null,
        2
      )
    );
  }
}

export default PerTestReporter;
