// Jenkins declarative pipeline for the Playwright suite.
// Works on Linux/macOS agents (sh) and Windows agents (bat).
// Needs: Node.js 18+ and npm on the agent's PATH, plus the JUnit plugin (installed by default).

pipeline {
    agent any

    parameters {
        choice(name: 'ENV', choices: ['qa', 'stg', 'dev'], description: 'Environment to test')
        choice(name: 'TAG', choices: ['@regression', '@login', '@products', '@cart', '@checkout'],
               description: 'Tag to run')
    }

    options {
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
        disableConcurrentBuilds()
        timestamps()
    }

    environment {
        CI  = 'true'                  // enables retries, forbidOnly and CI reporters in playwright.config.ts
        ENV = "${params.ENV ?: 'qa'}" // read by config/env.ts
        TAG = "${params.TAG ?: '@regression'}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                script {
                    run('node -v')
                    run('npm ci')
                    // --with-deps installs Linux system libraries (needs root/sudo); not used on Windows/macOS
                    run(isUnix() && !isMac() ? 'npx playwright install --with-deps chromium'
                                             : 'npx playwright install chromium')
                }
            }
        }

        stage('Test') {
            steps {
                script {
                    echo "Running ${env.TAG} on ${env.ENV.toUpperCase()}"
                    run("npx playwright test --grep \"${env.TAG}\"")
                }
            }
        }
    }

    post {
        always {
            junit testResults: 'test-results/junit.xml', allowEmptyResults: true
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                             allowEmptyArchive: true, fingerprint: false
            // Optional, needs the "HTML Publisher" plugin:
            // publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html',
            //                      reportName: 'Playwright Report', keepAll: true, alwaysLinkToLastBuild: true])
        }
    }
}

// Run a shell command on any agent OS.
def run(String cmd) {
    if (isUnix()) {
        sh cmd
    } else {
        bat cmd
    }
}

def isMac() {
    return isUnix() && sh(script: 'uname', returnStdout: true).trim() == 'Darwin'
}
