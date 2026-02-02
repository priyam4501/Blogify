package com.example.blog.service;

import com.example.blog.entity.Blog;
import com.example.blog.entity.User;
import com.example.blog.repository.BlogRepository;
import com.example.blog.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BlogService {

    private final BlogRepository blogRepository;
    private final UserRepository userRepository;

    public BlogService(BlogRepository blogRepository,
                       UserRepository userRepository) {
        this.blogRepository = blogRepository;
        this.userRepository = userRepository;
    }

    // ✅ Get blogs of logged-in user
    public List<Blog> getBlogs(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return blogRepository.findByUserId(user.getId());
    }

    // ✅ Create blog
    public void createBlog(Blog blog, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        blog.setId(null);
        blog.setUser(user);
        blogRepository.save(blog);
    }

    // 🔒 Update blog (OWNER ONLY)
    public void updateBlog(Long blogId, Blog updatedBlog, String email) {
        Blog blog = blogRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        if (!blog.getUser().getEmail().equals(email)) {
            throw new RuntimeException("You are not allowed to update this blog");
        }

        blog.setTitle(updatedBlog.getTitle());
        blog.setContent(updatedBlog.getContent());
        blogRepository.save(blog);
    }

    // 🔒 Delete blog (OWNER ONLY)
    public void deleteBlog(Long blogId, String email) {
        Blog blog = blogRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        if (!blog.getUser().getEmail().equals(email)) {
            throw new RuntimeException("You are not allowed to delete this blog");
        }

        blogRepository.delete(blog);
    }

    // ✅ Get blog by id (for edit page)
    public Blog getById(Long id, String email) {
        Blog blog = blogRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        if (!blog.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Access denied");
        }

        return blog;
    }
}
