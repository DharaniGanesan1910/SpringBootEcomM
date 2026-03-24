package app.ecom.product.service.impl;

import app.ecom.product.entity.Category;
import app.ecom.product.repository.CategoryRepository;
import app.ecom.product.service.CategoryService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // ✅ Add Category
    @Override
    public Category addCategory(Category category) {
        return categoryRepository.save(category);
    }

    // ✅ Get All Categories
    @Override
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    // ✅ Get Category by ID
    @Override
    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }
}