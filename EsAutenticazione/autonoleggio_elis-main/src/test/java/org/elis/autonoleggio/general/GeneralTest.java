package org.elis.autonoleggio.general;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.elis.autonoleggio.Application;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.ResultMatcher;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultHandlers;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@SpringBootTest
@ContextConfiguration( classes = Application.class)
@AutoConfigureMockMvc
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class GeneralTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private ObjectMapper objectMapper;



    protected<P> void callGetWithBody(P p, String url, ResultMatcher... matcher) throws Exception{
        callGetWithBody(p, url, null, matcher);
    }

    protected void callGetWithoutBody( String url, ResultMatcher... matcher) throws Exception{
        callGetWithoutBody( url,null, matcher);
    }

    protected<P> void callPostWithBody(P p, String url, ResultMatcher... matcher) throws Exception{
       callPostWithBody(p, url,null, matcher);
    }

    protected void callPostWithoutBody( String url, ResultMatcher... matcher) throws Exception{
        callPostWithoutBody( url,null, matcher);
    }

    protected<P> void callGetWithBody(P p, String url,String user, ResultMatcher... matcher) throws Exception{
       test(url,"GET",p,user,matcher);
    }

    protected void callGetWithoutBody( String url,String user, ResultMatcher... matcher) throws Exception{
        test(url,"GET",null,user,matcher);
    }

    protected<P> void callPostWithBody(P p, String url,String user, ResultMatcher... matcher) throws Exception{
        test(url,"POST",p,user,matcher);
    }

    protected void callPostWithoutBody( String url,String user, ResultMatcher... matcher) throws Exception{
        test(url,"POST",null,user,matcher);
    }

    protected ResultMatcher match(int result){
        return MockMvcResultMatchers.status().is(result);
    }

    protected ResultMatcher match(HttpStatus status){
        return match(status.value());
    }

    protected ResultMatcher match(String campo,String valore){
        return MockMvcResultMatchers.jsonPath("$."+campo).value(valore);
    }

    protected ResultMatcher match(String campo){
        return MockMvcResultMatchers.jsonPath("$."+campo).exists();
    }

    private MockHttpServletRequestBuilder urlGet(String url){
        return MockMvcRequestBuilders.get(url);
    }

    private MockHttpServletRequestBuilder urlPost(String url){
        return MockMvcRequestBuilders.post(url);
    }

    private<P> MockHttpServletRequestBuilder url(String url,String method,P p,String user) throws JsonProcessingException {
        MockHttpServletRequestBuilder builder=switch (method){
            case "GET" -> urlGet(url);
            case "POST" -> urlPost(url);
            default ->  null;
        };
        if(p!=null){
            String body = objectMapper.writeValueAsString(p);
            builder=builder.accept("application/json")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(body);
        }
        if(user!=null){
            builder=builder.header("User",user);
        }
        return builder;
    }

    private<P> void test(String url,String method,P p,String user,ResultMatcher...matchers) throws Exception{
        MockHttpServletRequestBuilder builder=url(url,method,p,user);
        ResultActions r= mockMvc.perform(builder);
        for(ResultMatcher m : matchers){
            r.andExpect(m);
        }
        r.andDo(MockMvcResultHandlers.print());

    }

}
