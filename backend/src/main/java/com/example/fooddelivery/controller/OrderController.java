package com.example.fooddelivery.controller;

import com.example.fooddelivery.model.OrderEntity;
import com.example.fooddelivery.model.OrderItemEntity;
import com.example.fooddelivery.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping
    public List<OrderEntity> getAllOrders() {
        return orderRepository.findAll();
    }

    @PostMapping
    @Transactional
    public OrderEntity placeOrder(@RequestBody OrderEntity order) {
        if (order.getItems() != null) {
            for (OrderItemEntity item : order.getItems()) {
                item.setOrder(order);
            }
        }
        return orderRepository.save(order);
    }
}
