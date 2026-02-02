package com.example.blog.controller;

import com.example.blog.entity.Blog;
import com.example.blog.service.BlogService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blogs")
@CrossOrigin(origins = "http://localhost:5173")
public class BlogController {

    private final BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    // ✅ Get blogs of logged-in user
    @GetMapping
    public List<Blog> getMyBlogs(Authentication authentication) {
        String email = authentication.getName();
        return blogService.getBlogs(email);
    }

    // ✅ Create new blog
    @PostMapping
    public void createBlog(@RequestBody Blog blog,
                           Authentication authentication) {

        System.out.println("➡️ Controller reached, auth = " + authentication);

        blogService.createBlog(blog, authentication.getName());
    }

    // ✅ Update blog
    @PutMapping("/{id}")
    public void updateBlog(@PathVariable Long id,
                           @RequestBody Blog blog,
                           Authentication authentication) {
        blogService.updateBlog(id, blog, authentication.getName());
    }

    // ✅ Delete blog
    @DeleteMapping("/{id}")
    public void deleteBlog(@PathVariable Long id,
                           Authentication authentication) {
        blogService.deleteBlog(id, authentication.getName());
    }


    // ✅ Get blog by id (for edit page)
    @GetMapping("/{id}")
    public Blog getBlogById(@PathVariable Long id,
                            Authentication authentication) {
        return blogService.getById(id, authentication.getName());
    }
}
