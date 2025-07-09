package org.elis.autonoleggio.mapper;

import org.elis.autonoleggio.dtos.request.MergeAutomobile;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.AutomobileForNoleggioDTO;
import org.elis.autonoleggio.entities.Automobile;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.entities.Foto;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class AutomobileMapper {

    public AutomobileForNoleggioDTO toNoleggioAutomobileDTO(Automobile request){
        AutomobileForNoleggioDTO auto=new AutomobileForNoleggioDTO();
        auto.setIdAutomobile(request.getId());
        auto.setMarca(formatString(request.getMarca()));
        auto.setTarga(request.getTarga()==null?"<unknown>":request.getTarga().toUpperCase());
        auto.setPrezzo(request.getPrezzo());
        auto.setModello(request.getModello()==null?"<unknown>":request.getModello().toUpperCase());
        return auto;
    }

    public Automobile toAutomobile(MergeAutomobile request){
        Automobile a=new Automobile();
        return toAutomobile(request,a);
    }

    public Automobile toAutomobile(MergeAutomobile request,Automobile auto){
        auto.setMarca(request.getMarca());
        auto.setTarga(request.getTarga());
        auto.setPrezzo(request.getPrezzo());
        auto.setModello(request.getModello());
        return auto;
    }

    public AutomobileDTO toAutomobileDTO(Automobile request){
        if(request==null)return null;
        AutomobileDTO auto=new AutomobileDTO();
        auto.setMarca(formatString(request.getMarca()));
        auto.setTarga(request.getTarga()==null?"<unknown>":request.getTarga().toUpperCase());
        auto.setPrezzo(request.getPrezzo());
        auto.setModello(request.getModello()==null?"<unknown>":request.getModello().toUpperCase());
        auto.setFoto(fromFoto(request));
        return auto;
    }

    public List<AutomobileDTO> toAutomobileDTOList(List<Automobile> request){
        if(request==null||request.isEmpty())return new ArrayList<>();
        return request.stream().map(this::toAutomobileDTO).toList();
    }


    public String fromFoto(Foto foto){
        return foto ==null?null: foto.getPath();
    }

    public List<String> fromFoto(List<Foto> list){
        if(list==null||list.isEmpty())return new ArrayList<>();
        return list.stream().map(this::fromFoto).toList();
    }

    public List<String> fromFoto(Automobile a){
        return fromFoto(a.getFotos());
    }

    private String formatString(String text){
        if(text==null)return "<unknow>";
        if(text.isEmpty())return "<unknow>";
        if(text.length()==1)return text.toUpperCase();
        return text.substring(0,1).toUpperCase()+text.substring(1).toLowerCase();
    }
}
