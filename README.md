# Web Development Final Project - *IceBreaker Web App*

Submitted by: **Chavonne Bowen**

This web app: **IceBreaker is a lightweight forum that helps graduate students and young professionals connect through simple, human conversations about careers, research, and real-life experiences.**

Time spent: **14** hours spent in total

## Required Features

The following **required** functionality is completed:


- [X] **Web app includes a create form that allows the user to create posts**
  - Form requires users to add a post title
  - Forms should have the *option* for users to add: 
    - additional textual content
    - an image added as an external image URL
- [X] **Web app includes a home feed displaying previously created posts**
  - Web app must include home feed displaying previously created posts
  - By default, each post on the posts feed should show only the post's:
    - creation time
    - title 
    - upvotes count
  - Clicking on a post should direct the user to a new page for the selected post
- [X] **Users can view posts in different ways**
  - Users can sort posts by either:
    -  creation time
    -  upvotes count
  - Users can search for posts by title
- [X] **Users can interact with each post in different ways**
  - The app includes a separate post page for each created post when clicked, where any additional information is shown, including:
    - content
    - image
    - comments
  - Users can leave comments underneath a post on the post page
  - Each post includes an upvote button on the post page. 
    - Each click increases the post's upvotes count by one
    - Users can upvote any post any number of times

- [X] **A post that a user previously created can be edited or deleted from its post pages**
  - After a user creates a new post, they can go back and edit the post
  - A previously created post can be deleted from its post page

The following **optional** features are implemented:


- [X] Web app implements pseudo-authentication
  - Users can only edit and delete posts or delete comments by entering the secret key, which is set by the user during post creation
  - **or** upon launching the web app, the user is assigned a random user ID. It will be associated with all posts and comments that they make and displayed on them
  - For both options, only the original user author of a post can update or delete it
- [ ] Users can repost a previous post by referencing its post ID. On the post page of the new post
  - Users can repost a previous post by referencing its post ID
  - On the post page of the new post, the referenced post is displayed and linked, creating a thread
- [ ] Users can customize the interface
  - e.g., selecting the color scheme or showing the content and image of each post on the home feed
- [ ] Users can add more characteristics to their posts
  - Users can share and view web videos
  - Users can set flags such as "Question" or "Opinion" while creating a post
  - Users can filter posts by flags on the home feed
  - Users can upload images directly from their local machine as an image file
- [ ] Web app displays a loading animation whenever data is being fetched

The following **additional** features are implemented:

- [X] Implemented user authentication with Supabase, including session persistence and protected routes to restrict content creation and editing to logged-in users only.
- [X]  Added responsive navigation bar with dynamic menu items based on user login state and integrated logout functionality.
- [X]Designed a live search bar with client-side filtering and real-time results updating across pages.
- [X] Enhanced UI feedback for loading states, empty search results, and error handling during data fetches.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<blockquote class="imgur-embed-pub" lang="en" data-id="a/iOlOmtT" data-context="false" ><a href="//imgur.com/a/iOlOmtT"></a></blockquote><script async src="//s.imgur.com/min/embed.js" charset="utf-8"></script>

GIF created with [ScreenToGif].

## Notes

1. State Synchronization: Keeping the search input value in sync between the NavBar component and the Posts page, despite the search input living in the navbar and filtering happening in a separate component.
2. Functional filtering: Client-side filtering of posts can be inefficient with large datasets; it may require changing input or shifting filtering to server-side queries for improved performance.
3. Handling Async Data: Managing async data fetching lifecycle from Supabase (loading states, errors) while ensuring filtered results update correctly as posts or search queries change.
4. Case-Insensitive and Partial Matching: Implementing natural search bar functionality with case-insensitive and partial string matching requires careful string handling.
5. UI Feedback: Providing clear user feedback when no results match the search query or when data is loading.
6. Routing and Query Preservation: Preserving the search query state across navigation or page reloads, if desired, to maintain user context.
7. Security and Performance: For assumed large datasets, the client-side filtering may be slow in loading or expose sensitive data; moving filtering to Supabase queries using ilike or full-text search enhances security and performance.

## License

    Copyright [2015] [Chavonne Bowen]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
