# PPP Database Schema

Source checked:
- MongoDB Compass screenshot for database `local/PPP`
- Backend model files and code references

Only the collections visible in the current database and referenced by the backend are listed here.

## 1. `users`
Used for:
- Authentication
- Onboarding profile
- Progress tracking
- Senior/community profile data
- Block list

Schema fields:
- `name` string, required, trimmed
- `email` string, required, unique, lowercase, trimmed
- `phone` string, optional, sparse
- `password` string, optional for Google users, min length 8, not selected by default
- `googleId` string, not selected by default
- `isGoogleUser` boolean, default `false`
- `college` string, trimmed
- `branch` string
- `currentYear` string, values used in app: `1st`, `2nd`, `3rd`, `Final`
- `targetGradYear` number
- `targetCompanies` array of strings
- `targetDate` date
- `learningLanguage` string, default `English`
- `comfortLevel` string, enum `beginner`, `basic`, `intermediate`, `advanced`
- `dailyHours` number, default `2`
- `isEmailVerified` boolean, default `false`
- `emailVerifyToken` string, not selected by default
- `emailVerifyExpires` date, not selected by default
- `passwordResetToken` string, not selected by default
- `passwordResetExpires` date, not selected by default
- `accountStatus` string, enum `active`, `suspended`, default `active`
- `adminNotes` string, default empty
- `lastLoginAt` date
- `onboardingComplete` boolean, default `false`
- `diagnosticComplete` boolean, default `false`
- `skillVector` object with:
- `dsa` number, default `0.5`
- `aptitude` number, default `0.5`
- `coreCS` number, default `0.5`
- `oops` number, default `0.5`
- `communication` number, default `0.5`
- `currentStage` number, default `1`
- `streak` number, default `0`
- `lastActiveDate` date
- `streakFreezeAvailable` number, default `1`
- `role` string, enum `user`, `admin`, default `user`
- `isSenior` boolean, default `false`
- `isVerified` boolean, default `false`
- `company` string, trimmed
- `jobRole` string, trimmed
- `gradYear` number
- `bio` string, max length `280`
- `xp` number, default `0`
- `blockedUsers` array of `User` ObjectIds

Indexes:
- `{ isSenior: 1, xp: -1 }`
- `{ company: 1 }`

Used by:
- auth
- profile
- onboarding
- progress and streak updates
- admin moderation
- chat/community block logic
- XP / ranking logic

## 2. `conversations`
Used for:
- Group chat channels
- Direct messages

Schema fields:
- `type` string, required, enum `group`, `dm`
- `name` string, trimmed, used for group channels only
- `company` string, trimmed, used for group channels only
- `participants` array of `User` ObjectIds
- `lastMessageAt` date, default current time
- `hiddenFor` array of `User` ObjectIds

Indexes:
- `{ participants: 1, lastMessageAt: -1 }`
- `{ type: 1, name: 1 }`

Used by:
- chat sidebar
- group/DM thread lookup
- unread ordering
- hide/unhide conversation behavior

## 3. `messages`
Used for:
- Individual chat messages inside a conversation

Schema fields:
- `conversationId` `Conversation` ObjectId, required
- `authorId` `User` ObjectId, required
- `body` string, required
- `readBy` array of `User` ObjectIds
- `deletedFor` array of `User` ObjectIds
- `deletedForEveryone` boolean, default `false`

Indexes:
- `{ conversationId: 1, createdAt: 1 }`

Used by:
- message timeline
- read receipts
- soft delete / unsend behavior

## 4. `notifications`
Used for:
- In-app notifications for messages, replies, likes, and system events

Schema fields:
- `userId` `User` ObjectId, required
- `kind` string, required, enum `message`, `reply`, `like`, `system`
- `fromUserId` `User` ObjectId, optional
- `title` string, required
- `body` string, optional
- `targetUrl` string, optional
- `read` boolean, default `false`

Indexes:
- `{ userId: 1, read: 1, createdAt: -1 }`

Used by:
- notification inbox
- notification badges
- deep links from alerts

## 5. `posts`
Used for:
- Community feed posts

Schema fields:
- `authorId` `User` ObjectId, required
- `kind` string, required, enum `experience`, `tip`
- `company` string, trimmed
- `role` string, trimmed
- `round` string, trimmed
- `year` number
- `title` string, trimmed
- `body` string, required
- `likes` number, default `0`
- `repliesCount` number, default `0`

Indexes:
- `{ kind: 1, createdAt: -1 }`
- `{ authorId: 1, createdAt: -1 }`

Used by:
- community feed
- post detail view
- author profile activity

## 6. `post_likes`
Used for:
- Tracking which user liked which post

Schema fields:
- `postId` `Post` ObjectId, required
- `userId` `User` ObjectId, required

Indexes:
- `{ postId: 1, userId: 1 }` unique
- `{ userId: 1 }`

Used by:
- like toggle state
- double-like prevention

## 7. `post_replies`
Used for:
- Replies/comments on community posts

Schema fields:
- `postId` `Post` ObjectId, required
- `authorId` `User` ObjectId, required
- `body` string, required

Indexes:
- `{ postId: 1, createdAt: 1 }`

Used by:
- post discussion thread
- reply counts

## 8. `reviews`
Used for:
- Public testimonials / reviews shown in the app

Schema fields:
- `userId` `User` ObjectId, optional
- `userName` string, required, trimmed
- `message` string, required, trimmed

Indexes:
- `{ createdAt: -1 }`

Used by:
- reviews page
- landing page social proof

## 9. `support_tickets`
Used for:
- User support / feedback submissions

Schema fields:
- `userId` `User` ObjectId, optional
- `userName` string, required, trimmed
- `userEmail` string, required, lowercase, trimmed
- `category` string, required, enum `bug_report`, `feature_request`, `general_feedback`, `account_issue`, `placement_guidance`
- `subject` string, required, trimmed
- `message` string, required, trimmed
- `status` string, enum `open`, `in_progress`, `resolved`, `rejected`, default `open`
- `adminNotes` string, default empty
- `replies` array of embedded objects with:
- `message` string, required
- `sentAt` date, default current time
- `sentBy` string, required
- `statusHistory` array of embedded objects with:
- `status` enum `open`, `in_progress`, `resolved`, `rejected`
- `changedAt` date, default current time
- `changedBy` string, required

Indexes:
- `{ status: 1, createdAt: -1 }`
- `{ category: 1, createdAt: -1 }`
- `{ userEmail: 1 }`
- text index on `subject`, `message`, `userName`, `userEmail`

Used by:
- support inbox
- admin ticket workflow
- search/filtering in admin

## 10. `test_results`
Used for:
- Aptitude, subject, interview, and AI interview test history

Schema fields:
- `userId` `User` ObjectId, required
- `module` string, required, enum `aptitude`, `subject`, `interview`, `ai_interview`
- `config` object with:
- `topicIds` array of strings
- `topicLabels` array of strings
- `areaIds` array of strings
- `difficulty` enum `All`, `Easy`, `Medium`, `Hard`, default `All`
- `numQuestions` number
- `timePerQuestionSec` number
- `mode` string
- `company` string
- `attempts` array of embedded attempts with:
- `questionId` string, required
- `topicId` string, required
- `topicLabel` string
- `areaId` string
- `difficulty` enum `Easy`, `Medium`, `Hard`
- `type` enum `mcq`, `fillup`, default `mcq`
- `selectedOption` mixed, default `null`
- `correctOption` mixed, required
- `isCorrect` boolean, required
- `timedOut` boolean, default `false`
- `timeTakenSec` number
- `aiScores.content` number 0-10
- `aiScores.clarity` number 0-10
- `aiScores.confidence` number 0-10
- `feedback` string
- `prompt` string
- `totalQuestions` number, required
- `correctCount` number, required
- `wrongCount` number, required
- `timedOutCount` number, default `0`
- `score` number, required, 0-100
- `totalTimeSec` number
- `takenAt` date, default current time

Indexes:
- `{ userId: 1, module: 1, takenAt: -1 }`
- `{ userId: 1, score: -1 }`
- `{ 'config.topicIds': 1 }`
- `{ module: 1, score: -1 }`

Used by:
- results/history pages
- dashboard analytics
- personal best tracking
- module-specific leaderboards

## 11. `user_prefs`
Used for:
- User app preferences

Schema fields:
- `userId` `User` ObjectId, required, unique
- `theme` string, enum `light`, `dark`, default `light`

Used by:
- settings/preferences UI
- theme persistence

## 12. `user_requests`
Used for:
- User requests/feedback submissions outside support tickets

Schema fields:
- `userId` `User` ObjectId, optional
- `userName` string, required, trimmed
- `userEmail` string, required, lowercase, trimmed
- `message` string, required, trimmed

Indexes:
- `{ createdAt: -1 }`
- `{ userEmail: 1 }`

Used by:
- requests page
- admin review of user requests

## 13. `admin_history`
Used for:
- Admin audit log

Schema fields:
- `adminId` `User` ObjectId, optional
- `adminEmail` string, required, lowercase, trimmed
- `action` string, required, max length `120`
- `module` string, required, enum `authentication`, `users`, `support`, `notifications`, `settings`, `general`, default `general`
- `metadata` mixed object, default `{ }`

Indexes:
- `{ createdAt: -1 }`
- `{ adminId: 1, createdAt: -1 }`

Used by:
- audit trail
- admin accountability

## 14. `admin_notifications`
Used for:
- Admin-created notification campaigns

Schema fields:
- `title` string, required, max length `100`
- `subject` string, required, max length `150`
- `message` string, required, max length `20000`
- `recipientType` string, required, enum `all_users`, `active_users`, `specific_user`
- `recipientUserId` `User` ObjectId, optional
- `recipientCount` number, default `0`
- `status` string, enum `draft`, `sent`, `failed`, default `draft`
- `sentBy` string, required, lowercase, trimmed
- `sentDate` date
- `deliveryStatus` string, default `draft`

Indexes:
- `{ createdAt: -1 }`
- `{ status: 1, createdAt: -1 }`
- `{ recipientType: 1, createdAt: -1 }`

Used by:
- admin notification composer
- sent/draft campaign management

## 15. `admin_settings`
Used for:
- Admin configuration and maintenance mode

Schema fields:
- `key` string, unique, default `singleton`
- `general.platformName` string, default `PPP`
- `general.supportEmail` string, lowercase, trimmed
- `general.contactEmail` string, lowercase, trimmed
- `general.footerText` string
- `notification.senderName` string, default `PPP Team`
- `notification.senderEmail` string, lowercase, trimmed
- `notification.replyToEmail` string, lowercase, trimmed
- `notification.emailFooter` string
- `maintenance.enabled` boolean, default `false`
- `maintenance.message` string, default maintenance message

Indexes:
- `{ key: 1 }` unique

Used by:
- maintenance mode middleware
- admin settings screen
- email sender defaults

## Not currently used in the live DB screenshot
- `aptitude_results` exists in code as [`Backend/src/models/AptitudeResult.js`](../Backend/src/models/AptitudeResult.js), but it is not visible in the MongoDB Compass screenshot you shared and there were no backend references found to it in the current codebase scan.

## Quick db summary
- Total collections visible in the screenshot: 15
- Core app data: `users`, `test_results`, `user_prefs`
- Community/chat: `posts`, `post_likes`, `post_replies`, `conversations`, `messages`, `notifications`
- Admin/support: `admin_history`, `admin_notifications`, `admin_settings`, `support_tickets`, `user_requests`, `reviews`
