# EHR

**BLOCKCHAIN based Multi Factor Authentication for EHR (Electronic Health Record) using Docker Containerization**

**EHR_SYSTEM_DOCUMENTATION covers the overall project and this documentation is done using AI use it for reference alone**

**In the Blockchain integration process the data storage is in SQL database that was a used method then data storage was done with docker only ,use BLOCKCHAIN_INTEGRATION_GUIDE for blockchain setup process alone**

**DOCKER** : Here the storage of EHR data is done using docker (docker desktop) so this app and the containerised files should be in running status for the stored EHR to be read or data be newly added into the docker.This is done so the containerized EHR data can be transfered to avoid data retenduncy .

**Blockchain setup** : Further the Blockchain setup is established using Metamask as it acts as a wallet for multiple blockchain sources and transactions can be approved based on the request and history of transactions can be viewed based on the account details. Sepolia Testnet is used as gas here and is obtained from google cloud => https://cloud.google.com/application/web3/faucet/ethereum/sepolia .This provides free 0.05 sepolia ETH as this is more than sufficient for running multiple testcases in the project as a single transaction costs about 0.09 ETH. OBTAIN THIS FREE GAS BY ENTERING THE RIGHT ACCOUNT DETAILS FROM METAMASK.

**REMIX IDE** : Smart Contract is used to define how the blockchain system works like to store,update and delete data.The smart contract is deployed in Remix IDE which is a designated platform for running the smart contracts and this IDE helps to connect with the metamask account so when EHR is needed to be stored from Remix IDE the access from Metamask is given .

**Multi Factor Authentication** : Additionally to improve security MFA is done firstly using phone number verification and then second factor authentication is done using a Time based OTP verification (TOTP) using speakeasy api which generates a random QR Code each time the user logs in which the user needs a authenticator app to access the random code .

The Frontend is created using react and the files are App.js is the main page of the frontend and then the TotpPage.js for the Multi Factor Authentication process , further UserDetails.js is used for providing additional information  
