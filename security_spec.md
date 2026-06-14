# Security Specification: Vaktra AI Leads

This document outlines the data invariants, threat model, and specific boundary payloads designed to test and secure Vaktra AI's lead form submissions in Firestore.

## 1. Data Invariants

For any document created in the `/leads` collection:
- `fullName` must be a string between 2 and 128 characters.
- `businessEmail` must be a valid email string between 5 and 128 characters.
- `phoneNumber` must be a string between 5 and 32 characters.
- `company` is optional/string up to 128 characters.
- `accessPreference` is a strictly bounded string selection, up to 128 characters.
- `timestamp` must be exactly the server timestamp (`request.time`).
- Read and delete operations must be disabled for public users to prevent email harvesting and contact leakages.

---

## 2. The "Dirty Dozen" Bypass Payloads

These are malicious or malformed payloads designed to attempt to compromise data integrity, perform spam injection, or cause ID poisoning. They should all be rejected.

| Payload ID | Targeted Security Rule | Attack Description | Payload / Scenario |
|---|---|---|---|
| DD-001 | Schema size check | Shadow field injection | `{ "fullName": "A", "businessEmail": "a@b.com", "phoneNumber": "12345", "accessPreference": "Default", "timestamp": "serverTimestamp", "isAdmin": true }` |
| DD-002 | Email format / limit | Massive email strings | `{ "fullName": "A", "businessEmail": "a".repeat(1000) + "@b.com", ... }` |
| DD-003 | String size limit | Super-sized subscriber name text | `{ "fullName": "X".repeat(500), "businessEmail": "x@b.com" ... }`|
| DD-004 | Temporal integrity | Client-provided timestamp | `{ "timestamp": "2020-01-01T00:00:00Z" }` |
| DD-005 | String size limit | ID Poisoning (junk document ID) | Attempt to write to `leads/junk-char-inject-#@&^%$#@` |
| DD-006 | Strict Keys count | Missing required fields | `{ "fullName": "Sarah" }` |
| DD-007 | Read access rules | Information harvesting (get) | Attempt to read `leads/anyId` publicly |
| DD-008 | Read access rules | Query scraper brute force (list) | Attempt to query `collection("leads")` publicly |
| DD-009 | Delete access rules | Data deletion sabotage | Attempt to delete `leads/anyId` |
| DD-010 | Update access rules | Data modification / hijacking | Attempt to edit an existing lead document |
| DD-011 | Field Type checking | Wrong variable type (Boolean) | `{ "fullName": true, "businessEmail": "a@b.com", ... }` |
| DD-012 | Value Poisoning | Wrong choice selection type | `{ "accessPreference": 12345 }` |
