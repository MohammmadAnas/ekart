package com.infy.ekart.product;

import java.util.ArrayList;
import java.util.List;

import org.hamcrest.Matchers;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.infy.ekart.product.api.CustomerProductAPI;
import com.infy.ekart.product.dto.ProductDTO;
import com.infy.ekart.product.service.CustomerProductServiceImpl;

@WebMvcTest(CustomerProductAPI.class)
@TestPropertySource(properties = {
        "ProductAPI.REDUCE_QUANTITY_SUCCESSFULL = Available quantity reduced for given product"
})
public class customerProductAPITest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CustomerProductServiceImpl customerProductService;

    private static final String PRODUCT_QUANTITY_UPDATED =
            "Available quantity reduced for given product";

    @Test
    public void testGetAllProducts_Valid() throws Exception {
        String url = "/product-api/products";

        ProductDTO mockProduct1 = new ProductDTO();
        mockProduct1.setProductId(1000);
        mockProduct1.setName("Bot E5s Plus");
        mockProduct1.setDescription("Smart phone with (13+13)MP rear camera and 8MP front camera");
        mockProduct1.setCategory("Electronics Mobile");
        mockProduct1.setBrand("Motobot");
        mockProduct1.setPrice(16000.0);
        mockProduct1.setAvailableQuantity(16000);

        ProductDTO mockProduct2 = new ProductDTO();
        mockProduct2.setProductId(1001);
        mockProduct2.setName("Xpress2");
        mockProduct2.setDescription("Smart phone with (50+14)MP rear camera and 12MP front camera");
        mockProduct2.setCategory("Electronics Mobile");
        mockProduct2.setBrand("Motobot");
        mockProduct2.setPrice(16000.0);
        mockProduct2.setAvailableQuantity(150);

        List<ProductDTO> mockProductList = new ArrayList<>();
        mockProductList.add(mockProduct1);
        mockProductList.add(mockProduct2);

        Mockito.when(customerProductService.getAllProducts()).thenReturn(mockProductList);

        mockMvc.perform(MockMvcRequestBuilders.get(url).contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].productId", Matchers.is(1000)));
    }

    @Test
    public void testGetProductById_Valid() throws Exception {
        ProductDTO mockProduct1 = new ProductDTO();
        mockProduct1.setProductId(1000);
        mockProduct1.setName("Bot E5s Plus");
        mockProduct1.setDescription("Smart phone with (13+13)MP rear camera and 8MP front camera");
        mockProduct1.setCategory("Electronics - Mobile");
        mockProduct1.setBrand("Motobot");
        mockProduct1.setPrice(16000.0);
        mockProduct1.setAvailableQuantity(16000);

        String url = "/product-api/product/";

        Mockito.when(customerProductService.getProductById(1000)).thenReturn(mockProduct1);

        mockMvc.perform(MockMvcRequestBuilders.get(url + 1000).contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.jsonPath("$.price", Matchers.is(16000.0)));
    }

    @Test
    public void testReduceAvailableQuantity_Valid() throws Exception {
        String url = "/product-api/update/";

        mockMvc.perform(MockMvcRequestBuilders.put(url + 1000)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(100)))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string(PRODUCT_QUANTITY_UPDATED));
    }

    @Test
    public void testSearchProducts_Valid() throws Exception {
        String url = "/product-api/products/search";

        ProductDTO mockProduct1 = new ProductDTO();
        mockProduct1.setProductId(1000);
        mockProduct1.setName("Bot E5s Plus");
        mockProduct1.setDescription("Smart phone");
        mockProduct1.setCategory("Electronics - Mobile");
        mockProduct1.setBrand("Motobot");
        mockProduct1.setPrice(16000.0);
        mockProduct1.setAvailableQuantity(100);

        ProductDTO mockProduct2 = new ProductDTO();
        mockProduct2.setProductId(1001);
        mockProduct2.setName("Bot E6");
        mockProduct2.setDescription("Android phone");
        mockProduct2.setCategory("Electronics - Mobile");
        mockProduct2.setBrand("Motobot");
        mockProduct2.setPrice(18000.0);
        mockProduct2.setAvailableQuantity(50);

        List<ProductDTO> products = new ArrayList<>();
        products.add(mockProduct1);
        products.add(mockProduct2);

        Mockito.when(customerProductService.searchProducts("Bot")).thenReturn(products);

        mockMvc.perform(MockMvcRequestBuilders.get(url)
                        .param("query", "Bot")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].productId").value(1000))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].name").value("Bot E5s Plus"))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].productId").value(1001))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].name").value("Bot E6"));

        Mockito.verify(customerProductService, Mockito.times(1)).searchProducts("Bot");
    }
}
