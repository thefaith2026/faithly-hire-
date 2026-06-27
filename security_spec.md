# Firebase Security Specification (TDD)

## 1. Data Invariants
- **User profiles** (`/users/{userId}`) can only be created or modified by the authenticated owner (`request.auth.uid == userId`). PII like email is fully isolated and only read by the owner.
- **Resumes** (`/resumes/{resumeId}`) and **Resume Versions** (`/resumeVersions/{versionId}`) must contain the owner's `userId` matching the authenticated user.
- **Applications** (`/applications/{applicationId}`) are private to the submitting user.
- **Community Posts** (`/posts/{postId}`) are publicly readable, but write/update/delete operations are restricted to the creator (`userId == request.auth.uid`).
- **Comments** (`/comments/{commentId}`) are publicly readable, but only writeable by the creator.
- **Reviews** (`/reviews/{reviewId}`) and **Contact Submissions** (`/contacts/{contactId}`) are securely partitioned.

## 2. The "Dirty Dozen" Payloads (Anti-Vulnerability Test Cases)
1. **Identity Spoofing on Profile**: Create/update user profile with ID `user-A` while authenticated as `user-B`. (Expected: `PERMISSION_DENIED`)
2. **Elevated Privilege Injection**: Update profile with `subscription_tier: "enterprise_pro"` or change other system fields. (Expected: `PERMISSION_DENIED`)
3. **Resume Theft**: Read or edit a resume document belonging to `user-A` while authenticated as `user-B`. (Expected: `PERMISSION_DENIED`)
4. **Orphaned Write**: Create a resume version referencing a non-existent resume document or user ID. (Expected: `PERMISSION_DENIED`)
5. **Junk ID Poisoning**: Write to a document with a 2MB random-character string ID. (Expected: `PERMISSION_DENIED`)
6. **Community Post Hijack**: Update another user's post content or title. (Expected: `PERMISSION_DENIED`)
7. **Vote Counter Spoofing**: Artificially increment/decrement `upvotes` field in a post without a valid transaction check. (Expected: `PERMISSION_DENIED`)
8. **Comment Deletion**: Delete a comment created by another user. (Expected: `PERMISSION_DENIED`)
9. **Private Information Scraping**: Read user profiles collection using a general list query without querying for the authenticated user ID. (Expected: `PERMISSION_DENIED`)
10. **System Field Alteration**: Modifying System-generated fields such as creation timestamps (`createdAt`). (Expected: `PERMISSION_DENIED`)
11. **Malicious Content Injection**: Submit contact form or review with an oversized payload. (Expected: `PERMISSION_DENIED`)
12. **Out of Order Status Updates**: Directly set a status to finished without matching the appropriate state logic. (Expected: `PERMISSION_DENIED`)

## 3. Security Rules Verification Strategy
All database paths are locked down by the standard catch-all and validated through strict Attribute-Based Access Control in the firestore ruleset.
